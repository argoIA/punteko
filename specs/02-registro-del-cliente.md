# 02 · Registro del cliente

> Paso 2 del flujo principal de `00-producto.md`: el cliente escanea el QR del
> local, se registra y añade su pase a Wallet.
> Tablas y acceso: ver `01-modelo-de-datos.md`. R5: ver `03-reglas-de-negocio.md`.
> Cómo se genera cada pase de Wallet: ver `04-pases-de-wallet.md`.

## Rutas
| Ruta                           | Qué muestra |
|--------------------------------|-------------|
| `/unete/{slug}`                | Logo + formulario de registro |
| `/unete/{slug}/privacidad`     | Política de privacidad del `business` |
| `/unete/{slug}/pase/{pass_id}` | Confirmación + botones de añadir a Apple Wallet y Google Wallet |

- Son públicas y sin login. Todo el acceso a BD es en servidor con
  `service_role` (el navegador nunca toca la BD).
- 404 si el `slug` no existe o el `business` no tiene `program` por defecto
  (`is_default = true`).
- 404 en `/unete/{slug}/pase/{pass_id}` si el `pass` no existe o no pertenece a un
  `customer` de ese `business`.
- Los envíos del formulario (`POST /unete/*`) están limitados por IP con una
  regla de Vercel Firewall, configurada a mano en el dashboard de Vercel.

## Página `/unete/{slug}`
Muestra el logo del `program` por defecto (si tiene) y, debajo, el formulario,
sin tarjeta del programa ni título. El botón de envío dice "Unirme",
con texto blanco sobre `business.button_color` (debe ser un color oscuro).

### Formulario
| Campo        | Obligatorio | Validación y normalización |
|--------------|-------------|----------------------------|
| Nombre       | Sí | Sin espacios sobrantes; 1–50 caracteres |
| Apellido(s)  | Sí | Sin espacios sobrantes; 1–50 caracteres |
| Email        | Sí | Sin espacios y en minúsculas; formato de email |
| Consentimiento RGPD | Sí | Checkbox sin marcar por defecto, con enlace a la política de privacidad |
| Promociones | No | Checkbox sin marcar por defecto: "Quiero recibir promociones de {business.name}" |

- Nombre y apellido(s) se guardan juntos en `customer.name`, separados por un espacio
  (p. ej. "Lucía Pérez García").
- La validación se hace en servidor (la del navegador es solo ayuda).
- Si algo falla, se vuelve a mostrar el formulario con los valores
  introducidos y un error junto a cada campo.
- Textos solo en español.

## Al enviar
1. Se busca el `customer` por (`business_id`, `email` normalizado).
2. Si no existe: se crea el `customer` con `consent_accepted_at = now`,
   `marketing_consent_at = now` si marcó promociones (si no, null), y su `pass`
   en el `program` por defecto (`stamp_count = 0`). Redirección a
   `/unete/{slug}/pase/{pass_id}`.
3. Si ya existe: no se modifican sus datos, sus consentimientos ni su `pass` (R5),
   y no se le redirige a él. Se muestra "No hemos podido completar el registro
   con este email. Pregunta en el local." Así, saber el email de otra persona no
   da acceso a su pase y el mensaje no dice que tenga una tarjeta.

Crear `customer` + `pass` es una sola transacción. Si dos envíos con el mismo
email llegan a la vez, el `unique` de la BD evita duplicados y el segundo se
trata como un cliente que ya existe (paso 3).

### Email "Tu tarjeta de {business.name}" (extra, sin construir)
- Para un cliente que ha perdido su tarjeta: lo envía el dueño desde el
  dashboard. Nunca se envía solo al registrarse.
- Se envía con Resend desde el dominio de Punteko.
- Contenido: saludo con el nombre del `customer` y un botón al enlace de su pase.
- Si el envío falla, se muestra un error y se puede reintentar; no se
  revela el pase en pantalla.

## Página `/unete/{slug}/pase/{pass_id}`
- Logo del `program` (si tiene), centrado.
- Saludo "Hola, {nombre}" con la primera palabra de `customer.name` y debajo
  "Tu tarjeta de {business.name} está lista.". Cada palabra aparece por separado
  (sube y pasa de desenfocada a nítida); sin animación con `prefers-reduced-motion`.
- Adelanto de la tarjeta, en blanco sobre `business.button_color`: "Con {N} sellos
  consigues", el premio y una casilla vacía por sello (hasta 7 en una fila; desde 8,
  en dos filas). Si hay varios premios, el más antiguo.
- Botones oficiales de Apple ("Añadir a Cartera de Apple") y Google ("Añadir a Google
  Wallet"), sin modificar, apilados y siempre los dos (sin detectar el dispositivo).
  Apuntan a `/api/wallet/apple/{pass_id}` y `/api/wallet/google/{pass_id}` (ver
  `04-pases-de-wallet.md`).
- Al tocar uno de los dos botones, ambos se sustituyen por el icono de carga de sellos
  con "Preparando tu tarjeta…" y se ignoran más toques mientras el servidor genera el
  pase.
- La carga se quita en cuanto el pase está generado: en Apple, cuando llega el
  `.pkpass` (la página no navega, así que lo detecta por la cookie
  `wallet-pass-ready`); en Google, cuando el cliente vuelve a la página. Entonces
  el saludo se cambia por "¡Listo, {nombre}!" con "Tu tarjeta ya está en tu Wallet.
  Enséñala en caja cada vez que vengas.", desaparecen los botones y abajo queda
  "¿No te aparece? Vuelve a añadirla", que vuelve a mostrar el saludo y los botones.
- Si pasados 15 segundos no ha llegado el pase, vuelven los botones con "No hemos
  podido preparar tu tarjeta. Vuelve a intentarlo." encima, en rojo.
- La URL sirve para volver más tarde a añadir el pase. Quien la tiene puede
  añadir el pase, así que solo se muestra al registrarse por primera vez o se
  envía al email del cliente.

## RGPD
- Responsable del tratamiento: el `business`. Encargado: Punteko.
- Finalidades: gestionar la tarjeta de sellos (obligatoria) y, solo si el
  cliente marca la casilla, enviarle promociones (LSSI). Son dos
  consentimientos separados.
- La lista de clientes a los que se pueden enviar promociones son los que
  tienen `marketing_consent_at` no null.
- La política de privacidad es una página pública por `business`
  (`/unete/{slug}/privacidad`), enlazada desde el formulario en una pestaña nueva.
- Muestra `legal_name` y `legal_address` del `business` y el email de contacto de
  Punteko (`PRIVACY_EMAIL`). Si falta alguno, da 404: nunca se publica incompleta.
- Los datos se conservan hasta que el cliente pida su supresión o el `business`
  deje de usar Punteko.
- Derechos de acceso, rectificación y supresión: por email al contacto de la
  política; el admin los ejecuta a mano (borrar el `customer` borra en
  cascada su pase, sellos y canjes).

## Fuera de alcance
- Verificar el email del cliente.
- Que el cliente edite o borre sus datos desde la web.
- Captcha y límites de envíos en la propia app (más allá de la regla de Vercel).
- Otros idiomas.

## Código
| Regla | Archivos |
|---|---|
| Página `/unete/{slug}` y formulario | `src/app/unete/[slug]/page.tsx` · `src/app/unete/[slug]/ui/RegistrationForm/index.tsx` |
| Al enviar | `src/app/unete/[slug]/actions.ts` · `src/domain/registration.ts` · `src/domain/customer.ts` · `supabase/migrations/20261203161010_add_register_customer_function.sql` |
| Email "Tu tarjeta de…" | pendiente |
| Página `/unete/{slug}/pase/{pass_id}` | `src/app/unete/[slug]/pase/[passId]/page.tsx` · `src/app/unete/[slug]/pase/[passId]/ui/PassWallet/index.tsx` · `src/app/unete/[slug]/pase/[passId]/ui/WalletButtons/index.tsx` · `src/app/unete/[slug]/pase/[passId]/lib/use-wallet-pass-status.ts` · `src/lib/wallet/wallet-pass-ready-cookie.ts` |
| RGPD | `src/app/unete/[slug]/privacidad/page.tsx` · `src/app/unete/[slug]/privacidad/ui/PrivacyPolicy/index.tsx` |
