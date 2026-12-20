# 04 · Pases de Wallet (Apple y Google)

> Cómo se genera el pase de cada `pass` en Apple Wallet y Google Wallet, cómo
> se añade desde `/unete/{slug}/pase/{pass_id}` y cómo se actualiza en el móvil
> tras cada sello y canje. Las notificaciones del dueño: ver `09-notificaciones.md`.
> Tablas: ver `01-modelo-de-datos.md`. Sellos y canjes: ver `03-reglas-de-negocio.md`.

## Principios
- La BD es la fuente de verdad. Apple y Google solo renderizan el `pass`:
  nunca se lee de ellos el número de sellos.
- El contenido del pase (textos, colores, QR) se calcula con funciones puras
  en `src/domain/`, probadas con TDD (`it("W2: ...")`). Firmar, llamar a las
  APIs y enviar pushes vive en `src/lib/wallet/`.
- Si Apple o Google fallan al actualizar, el sello o el canje ya está
  guardado y sigue siendo válido: el error se registra y no se reintenta.

## W1 · Contenido común
Los dos pases muestran lo mismo, calculado a partir de `pass`, `program`,
`business`, `customer` y el `reward` del programa (en el MVP hay uno; si
hubiera varios, el más antiguo).

| Dato | Valor |
|------|-------|
| Negocio | `business.name` |
| Título | `program.name` (solo en Google: en Apple basta con el logo) |
| Logo | `program.logo_url` (PNG público) |
| Sellos dibujados | `{program.stamp_images_url}/stamps-{stamp_count}.png`. Sin `stamp_images_url`, la tarjeta solo muestra texto |
| Colores | `program.background_color` y `program.foreground_color` |
| Sellos | `"{stamp_count} / {N}"`, con N = `program.stamps_required` |
| Premio | `"{N} sellos = {reward.description}"` |
| Progreso del premio | `"Te faltan {N - stamp_count} sellos para"`, `"Te falta 1 sello para"` si falta uno y `"Ya es tuyo"` si está completo |
| Cómo ganar sellos | `program.earn_rule` |
| Cliente | `customer.name` |
| QR | `pass.id` (lo que lee el dashboard al escanear) |

Textos solo en español.

## W2 · Apple Wallet
Un `.pkpass` de estilo `storeCard` por `pass`, generado al vuelo en cada
petición (no se guarda).

### `pass.json`
| Campo | Valor |
|-------|-------|
| `passTypeIdentifier` / `teamIdentifier` | Variables de entorno |
| `serialNumber` | `pass.id` |
| `organizationName` | `business.name` |
| `description` | `"Tarjeta de sellos de {business.name}"` |
| `backgroundColor` / `foregroundColor` / `labelColor` | Colores del `program` en `rgb(r, g, b)`; `labelColor` = `foregroundColor` |
| `headerFields` | `stamps`: "Sellos" = Sellos de W1, con el `changeMessage` de Notificación |
| `secondaryFields` | `reward`: Progreso del premio de W1 = `reward.description` |
| `backFields` | "Novedades", solo si el cliente acepta promociones (`09`); "Cómo conseguir sellos" = `earn_rule`; "Premio" = Premio de W1; "Privacidad" = `{APP_URL}/unete/{slug}/privacidad` |
| `barcodes` | Un QR: `message` = `pass.id`, `messageEncoding` = `iso-8859-1`, `altText` = `customer.name` |
| `webServiceURL` | `{APP_URL}/api/wallet/apple` |
| `authenticationToken` | Ver W3 |

- Imágenes: `icon.png` y `logo.png` son el PNG de `program.logo_url` (el
  admin lo sube ya con un tamaño adecuado; no se redimensiona).
  `strip.png` son los Sellos dibujados de W1, si los hay. Cada imagen se
  incluye también como `@2x` y `@3x` para que se vea nítida.
- Firma: `manifest.json` con el SHA-1 de cada archivo y `signature` PKCS#7
  separada, firmada con el certificado del Pass Type ID y el WWDR de Apple.

### Notificación
El `changeMessage` hace que el móvil muestre una notificación al recibir un
sello o un canje (el de "Novedades" está en `09`). Apple sustituye `%@` por los Sellos de W1.

| Estado del pase | `changeMessage` |
|-----------------|-----------------|
| Faltan varios sellos | "Has sumado un sello (%@). Te faltan {N - stamp_count} para tu premio." |
| Falta 1 sello | "Has sumado un sello (%@). Te falta 1 para tu premio." |
| Completo | "Has sumado un sello (%@). ¡Ya tienes tu premio!" |
| 0 sellos (tras un canje) | "Premio canjeado. Tu tarjeta empieza de nuevo (%@)." |

### Ruta de descarga
`GET /api/wallet/apple/{pass_id}` → `.pkpass` con `Content-Type:
application/vnd.apple.pkpass`. Es el destino del botón "Añadir a
Cartera de Apple". 404 si el `pass` no existe. Pública: el `pass_id` (uuid) es el
secreto, igual que en `/unete/{slug}/pase/{pass_id}`.
Se sirve con `Cache-Control: no-store` (cada toque genera el pase de nuevo) y pone la cookie `wallet-pass-ready=1` (60 s, legible desde el
navegador) para que la página del pase sepa que el `.pkpass` ya llegó (ver
`02-registro-del-cliente.md`).

## W3 · Apple: servicio web de actualización
Implementa el PassKit Web Service bajo `{APP_URL}/api/wallet/apple`.

- **Token:** `authenticationToken` = HMAC-SHA256 de `pass.id` con
  `APPLE_AUTH_TOKEN_SECRET`, en hex. No se guarda: se recalcula y se compara.
  Toda petición del dispositivo (salvo `log`) lleva `Authorization: ApplePass
  {token}`. Se compara en tiempo constante.
- Si `passTypeIdentifier` no es el nuestro → 404.
- Si el `pass` no existe o el token no coincide con el del `serialNumber` →
  401, la misma respuesta en los dos casos para no revelar qué pases existen.

| Método y ruta | Qué hace |
|---------------|----------|
| `POST /v1/devices/{deviceId}/registrations/{passTypeId}/{serial}` | Guarda (`deviceId`, `pushToken` del body, `pass_id`). 201 si es nuevo, 200 si ya existía (actualiza el `pushToken`). 400 si el registro no es válido (ver abajo) |
| `DELETE /v1/devices/{deviceId}/registrations/{passTypeId}/{serial}` | Borra el registro. 200 |
| `GET /v1/devices/{deviceId}/registrations/{passTypeId}?passesUpdatedSince={tag}` | `{ serialNumbers, lastUpdated }` de los pases registrados en ese dispositivo con `updated_at > tag` (sin `tag`: todos). 204 si no hay ninguno. Sin token |
| `GET /v1/passes/{passTypeId}/{serial}` | El `.pkpass` actual con `Last-Modified` = `pass.updated_at`. 304 si `If-Modified-Since` ≥ `updated_at` |
| `POST /v1/log` | Escribe los mensajes en el log del servidor. Solo los textos de `logs`, como mucho 20, cada uno recortado a 500 caracteres y con los saltos de línea cambiados por espacios. Si el body no es válido no escribe nada. Siempre 200 |

`lastUpdated` y `passesUpdatedSince` son `pass.updated_at` en milisegundos
desde epoch (como texto).

Un registro de dispositivo solo es válido si:
- el `deviceId` es alfanumérico, de 1 a 64 caracteres;
- el `pushToken` es hexadecimal, de 64 a 200 caracteres;
- el pase tiene menos de 5 dispositivos registrados, o este `deviceId` ya es
  uno de ellos (entonces solo se actualiza su `pushToken`).

Así nadie que conozca el `pass.id` puede llenar la tabla de dispositivos
falsos ni multiplicar los push de cada sello.

### Tabla `apple_device_registration`
| Campo                        | Tipo | Notas |
|------------------------------|------|-------|
| `id`                         | uuid | PK |
| `device_library_identifier`  | text | not null |
| `push_token`                 | text | not null |
| `pass_id`                    | uuid | FK → `pass`, not null, `on delete cascade` |
| | | unique (`device_library_identifier`, `pass_id`) |

RLS activado y sin políticas: solo se accede con `service_role` desde estas
rutas.

### Push
Tras cada sello o canje se envía un push vacío (`{}`) a cada `push_token`
registrado para ese `pass`: APNs HTTP/2 (`api.push.apple.com`), `apns-topic` =
`passTypeIdentifier`, autenticado con el certificado del Pass Type ID. El
dispositivo pide entonces el pase nuevo con W3. Si APNs responde 410, se
borra ese registro.

## W4 · Google Wallet
- `program` → `LoyaltyClass` con id `{GOOGLE_WALLET_ISSUER_ID}.{program.id}`.
- `pass` → `LoyaltyObject` con id `{GOOGLE_WALLET_ISSUER_ID}.{pass.id}`.

### `LoyaltyClass`
| Campo | Valor |
|-------|-------|
| `issuerName` | `business.name` |
| `programName` | `program.name` |
| `programLogo` | `program.logo_url` |
| `hexBackgroundColor` | `program.background_color` |
| `reviewStatus` | `UNDER_REVIEW` |
| `classTemplateInfo` | Una fila en el frontal: el premio a la izquierda y los sellos a la derecha |

Google no admite color de texto: `foreground_color` no se usa.

### `LoyaltyObject`
| Campo | Valor |
|-------|-------|
| `classId` | Id de la `LoyaltyClass` del `program` |
| `state` | `ACTIVE` |
| `accountName` | `customer.name` |
| `loyaltyPoints` | `label` "Sellos", `balance.string` = Sellos de W1 |
| `barcode` | `QR_CODE` con `value` = `pass.id` y `alternateText` = `customer.name` |
| `heroImage` | Sellos dibujados de W1, si los hay. Google los coloca debajo del QR |
| `textModulesData` | Progreso del premio de W1 = `reward.description`; "Cómo conseguir sellos" = `earn_rule` |

### Añadir a Google Wallet
`GET /api/wallet/google/{pass_id}` → redirección a
`https://pay.google.com/gp/v/save/{jwt}`. Es el destino del botón "Añadir a
Google Wallet". 404 si el `pass` no existe.

- El JWT (`typ: savetowallet`, `aud: google`, `iss` = email de la service
  account, `origins` = [`APP_URL`]) se firma con RS256 con la clave de la
  service account y lleva la `LoyaltyClass` y el `LoyaltyObject` completos.
- Google crea la clase y el objeto si no existen. Si ya existen, conserva
  los suyos, que están al día por las actualizaciones.

### Actualización
Tras cada sello o canje se hace `PATCH` del `LoyaltyObject` completo con la API REST de Google Wallet, autenticada con un token
OAuth de la service account (scope `wallet_object.issuer`). Si responde 404
(el cliente nunca lo guardó), se ignora. Google refresca el pase en el móvil.

El `PATCH` lleva `notifyPreference: NOTIFY_ON_UPDATE` para que Google avise al
cliente cuando cambian sus sellos. El texto del aviso lo decide Google, con un
máximo de 3 avisos por pase cada 24 horas.

## W5 · Tras cada sello o canje
1. Se confirma la transacción de `03`, que además pone `pass.updated_at = now`.
2. Después: push de Apple (W3) y `PATCH` de Google (W4).
3. El dashboard muestra el resultado del sello o canje aunque falle el
   paso 2; ese fallo solo se registra en el log.

## Variables de entorno
| Variable | Uso |
|----------|-----|
| `APP_URL` | URL pública (`webServiceURL`, `origins`) |
| `APPLE_PASS_TYPE_ID` | `passTypeIdentifier` y `apns-topic` |
| `APPLE_TEAM_ID` | `teamIdentifier` |
| `APPLE_PASS_CERT` | Certificado del Pass Type ID (PEM en base64) |
| `APPLE_PASS_KEY` | Clave privada del certificado (PEM en base64) |
| `APPLE_WWDR_CERT` | Certificado intermedio WWDR de Apple (PEM en base64) |
| `APPLE_AUTH_TOKEN_SECRET` | Secreto del HMAC de W3 |
| `GOOGLE_WALLET_ISSUER_ID` | Prefijo de los ids de clase y objeto |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | `iss` del JWT y OAuth |
| `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` | Firma del JWT y OAuth (PEM) |

## Fuera de alcance
- Propagar a los pases ya emitidos cambios del `program` (logo, colores,
  textos): los hace el admin a mano si hace falta.
- Reintentos o cola si Apple o Google fallan al actualizar.
- Caducidad del pase y geolocalización (avisos al pasar cerca del local).
- Pases para otros wallets (Samsung, etc.).

## Código
| Regla | Archivos |
|---|---|
| W1 | `src/domain/wallet-card.ts` · `src/lib/wallet/find-wallet-card.ts` |
| W2 | `src/domain/apple-wallet.ts` · `src/lib/wallet/apple-pkpass.ts` · `src/app/api/wallet/apple/[passId]/route.ts` |
| W3 | `src/domain/apple-authentication.ts` · `src/domain/apple-device.ts` · `src/domain/apple-updates.ts` · `src/domain/apple-logs.ts` · `src/lib/wallet/apple-authorization.ts` · `src/lib/wallet/apple-auth-token.ts` · `src/lib/wallet/apple-registrations.ts` · `src/lib/wallet/apple-push.ts` · `src/app/api/wallet/apple/v1/devices/[deviceId]/registrations/[passTypeId]/[serial]/route.ts` · `src/app/api/wallet/apple/v1/devices/[deviceId]/registrations/[passTypeId]/route.ts` · `src/app/api/wallet/apple/v1/passes/[passTypeId]/[serial]/route.ts` · `src/app/api/wallet/apple/v1/log/route.ts` |
| W4 | `src/domain/google-wallet.ts` · `src/lib/wallet/google-api.ts` · `src/lib/wallet/google-jwt.ts` · `src/lib/wallet/google-save-url.ts` · `src/lib/wallet/google-update.ts` · `src/app/api/wallet/google/[passId]/route.ts` |
| W5 | `src/lib/wallet/update-wallet-pass.ts` |
| Variables de entorno | `src/lib/env.ts` · `.env.example` |
