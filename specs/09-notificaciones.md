# 09 · Notificaciones

> El dueño escribe un mensaje corto (p. ej. "Nuevo tiramisú de pistacho") y lo
> envía al momento a los clientes que aceptan promociones, como notificación de
> Apple Wallet y Google Wallet. Nunca por email.
> Tablas: ver `01-modelo-de-datos.md`. Pases: ver `04-pases-de-wallet.md`.
> Panel y pestañas: ver `05-dashboard-del-dueno.md`.

## Principios
- Una notificación enviada no se puede deshacer: la pantalla evita enviarla por
  error, con una errata o dos veces.
- El servidor decide si se puede enviar; la pantalla solo lo muestra.
- Se dice "Enviada a N clientes", nunca "Recibida": no sabemos quién la ve.

## Reglas
- N1. El mensaje, sin espacios al principio ni al final, tiene entre 1 y 120
  caracteres. Se admiten emojis y cualquier signo; los saltos de línea se
  cambian por espacios.
- N2. Máximo una notificación al día por `business`. El día es el natural en
  hora de España (`Europe/Madrid`): a las 00:00 se puede enviar otra. Así queda
  margen para los avisos de los sellos (Google permite 3 cada 24 horas).
- N3. Solo se envía a los `customer` del `business` con `marketing_consent_at`
  no null en el momento del envío.
- N4. Sin ningún cliente que acepte promociones no se puede enviar.

N1, N2 y N4 las aplica el dominio. Además, la BD impide guardar dos
notificaciones del mismo `business` y día (`01`), aunque haya dos pestañas
abiertas o un doble toque.

## Pestaña "Notificaciones" (`/dashboard/notifications`)
- Título "Notificaciones" y el botón "Enviar notificación", que abre
  `/dashboard/notifications/new`. En el móvil va debajo del título; en pantallas
  grandes (1024 px o más), a la derecha, en la misma línea que el título.
- El botón está `disabled`, con el motivo siempre visible debajo (en el móvil
  no hay hover):

| Caso | Motivo |
|------|--------|
| Ya se envió una hoy (N2) | "Ya enviaste la notificación de hoy. Podrás enviar otra mañana." |
| Nadie acepta promociones (N4) | "Aún no tienes clientes que acepten promociones." |

- Debajo, el historial: una tabla con las notificaciones del `business`, de la
  más reciente a la más antigua, sin paginación. Columnas: Fecha, Hora (las
  dos de España), Mensaje (completo) y Clientes (a cuántos se envió).
- Sin notificaciones: "Aún no has enviado notificaciones".
- Mientras carga, un esqueleto con la misma forma.

## Nueva notificación (`/dashboard/notifications/new`)
- En el móvil, la cabecera solo lleva el logo: sin pestañas ni "Escanear".
- En pantallas grandes (1024 px o más) se mantienen las pestañas a la izquierda,
  con "Notificaciones" como actual, y el menú del avatar. "Escanear" no se
  muestra.
- Desde 1280 px, dos columnas: 2/3 para el mensaje y los botones ("Cancelar" a la
  izquierda y "Enviar a {N} clientes" a la derecha, en la misma línea) y 1/3 para
  la vista previa. Por debajo (tablet y móvil), todo en una sola columna de
  448 px como máximo.

En una columna, de arriba abajo:
1. Campo de texto "Mensaje", con el placeholder "Nuevo tiramisú de pistacho".
   Debajo, siempre visibles, "Máximo 120 caracteres" y el contador "34/120". Se
   puede escribir de más: el contador y el campo pasan a `invalid` y no se
   puede enviar. El texto nunca se corta solo.
2. Vista previa, que cambia al escribir, sobre el gris de las métricas
   (`--color-surface`), con un selector "iPhone" (por defecto) / "Android".
   El aviso lleva el logo del negocio (`program.logo_url`), como en el móvil:
   - iPhone: el aviso con el mensaje. Debajo: "Vista aproximada del aviso en la
     pantalla bloqueada."
   - Android: el aviso, con "El texto lo decide Google" en lugar del mensaje, y
     el mensaje tal como se lee al abrir la tarjeta. Debajo: "Tu mensaje
     se lee al abrir la tarjeta."
3. Botón "Enviar a {N} clientes" ("Enviar a 1 cliente"), `disabled` si el mensaje
   no cumple N1.
4. "Cancelar": vuelve a la pestaña sin enviar ni guardar nada.

Mientras carga, un esqueleto con la forma y las medidas del formulario, para que la
página no salte.

Si ya no se puede enviar (N2 o N4), la ruta redirige a la pestaña.

### Confirmación
"Enviar a {N} clientes" abre un diálogo:
- Título: "¿Enviar la notificación a {N} clientes?"
- El mensaje, tal como se enviará.
- Texto: "La recibirán los clientes que aceptaron promociones. No podrás
  deshacerlo ni enviar otra hasta mañana."
- "Enviar a {N} clientes" y "Seguir editando" (con el foco al abrirse). "Seguir
  editando", Esc o tocar fuera cierran el diálogo y conservan el mensaje.
- Mientras se envía, el botón está en `loading`, "Seguir editando" en `disabled`
  y el diálogo no se puede cerrar.

### Resultado
| Resultado | Qué se ve |
|-----------|-----------|
| Enviada | Vuelve a la pestaña, con "Enviada a {N} clientes" y la notificación la primera del historial |
| No se pudo enviar | El diálogo sigue abierto, con el mensaje, "No se pudo enviar la notificación", "Vuelve a intentarlo. No se enviará dos veces." y el botón "Reintentar" |
| Ya se envió una hoy (N2) | Vuelve a la pestaña, que muestra la de hoy |
| Nadie acepta promociones (N4) | Vuelve a la pestaña: "Aún no tienes clientes que acepten promociones." |

- N es el número calculado por el servidor al enviar; puede variar respecto al
  del botón si alguien se ha registrado entretanto.
- "Enviada a {N} clientes" se ve durante el primer minuto tras el envío; después
  queda solo en el historial.
- No se muestran fallos por cliente: Apple y Google dicen si aceptan cada envío,
  no si al cliente le llegó.

## Envío
1. Con la sesión del dueño se lee su `business` y se aplican las reglas.
2. `save_notification` guarda la `notification` y pone `updated_at = now` en los
   pases de los destinatarios (N3), en la misma transacción.
3. Se avisa a Apple y a Google por tandas de 20 pases, una por segundo como
   máximo, sin abrir una conexión ni pedir un token por cada pase.
4. El dueño ve el resultado cuando terminan todas las tandas.

- "No se pudo enviar" es que no se pudo guardar, que no hubo respuesta del
  servidor o que Apple y Google rechazaron todos los envíos. En este último caso
  se borra la `notification`, para que no cuente como la del día (N2).
- Si se acepta alguno, la notificación cuenta como enviada. Los rechazados se
  registran en el log, sin reintentos. En iPhone, el mensaje llega con la
  siguiente actualización del pase.
- Si se perdió la respuesta pero sí se envió, al reintentar N2 lo detecta y no se
  envía otra vez.
- No es un fallo que el cliente no tenga la tarjeta guardada (sin dispositivo
  registrado en iPhone y 404 en Google): se ignora, pero cuenta en N.

## En la tarjeta
### Apple Wallet
- Campo `news` en `backFields`, solo en los pases de clientes con
  `marketing_consent_at` no null: etiqueta "Novedades", valor
  "{message} ({día y mes})", p. ej. "Nuevo tiramisú de pistacho (18 dic)", y
  `changeMessage` = `%@`.
- Muestra la última `notification` del `business`. Si no hay ninguna, "Aún no hay
  novedades".
- Es un campo aparte de "Sellos" porque iPhone solo avisa si cambia el valor del
  campo. Por eso lleva la fecha: repetir un mensaje otro día también avisa.

### Google Wallet
- `addMessage` sobre el `LoyaltyObject`, con `messageType: TEXT_AND_NOTIFY`,
  `id` = `notification.id`, `header` = `business.name` y `body` = `message`.
- El texto del aviso en la pantalla bloqueada lo controla Google. El mensaje se
  lee dentro de la tarjeta.

## Por verificar en móviles reales, antes de producción
- iPhone: que un campo de `backFields` avisa, y cuántos caracteres se ven en la
  pantalla bloqueada (puede cambiar los 120 de N1).
- iPhone: si los pases ya emitidos, que aún no tienen `news`, avisan en el primer
  envío. Si no, al desplegar se actualizan una vez todos los pases.
- Android: qué texto muestra el aviso, si sus 3 avisos diarios se comparten con
  los de los sellos y qué pasa al superar los 10 mensajes por objeto.

## Fuera de alcance
- Programar envíos y guardar borradores.
- Elegir a qué clientes se envía.
- Editar, borrar o reenviar una notificación.
- Saber quién la recibió o la leyó.
- Imágenes y enlaces en el mensaje.
- Avisos al pasar cerca del local.

## Código
| Regla | Archivos |
|---|---|
| N1 | `src/domain/notification.ts` |
| N2 | `src/domain/notification.ts` · `src/lib/notifications/find-notification-outbox.ts` |
| N3 | `src/lib/notifications/find-notification-outbox.ts` |
| N4 | `src/domain/notification.ts` |
| Pestaña "Notificaciones" | `src/app/(owner)/dashboard/(tabs)/notifications/page.tsx` · `src/app/(owner)/dashboard/(tabs)/notifications/ui/SendAction/index.tsx` · `src/app/(owner)/dashboard/(tabs)/notifications/ui/NotificationHistory/index.tsx` · `src/lib/notifications/list-notifications.ts` |
| Nueva notificación | `src/app/(owner)/dashboard/notifications/new/page.tsx` · `src/app/(owner)/dashboard/notifications/new/ui/form/NotificationForm/index.tsx` · `src/app/(owner)/dashboard/notifications/new/ui/preview/NotificationPreview/index.tsx` |
| Confirmación y resultado | `src/app/(owner)/dashboard/notifications/new/ui/form/SendDialog/index.tsx` · `src/app/(owner)/dashboard/notifications/new/actions.ts` |
| Envío | `src/lib/notifications/deliver-notification.ts` · `src/lib/wallet/send-news.ts` · `src/domain/delivery.ts` |
| En la tarjeta: Apple Wallet | `src/domain/apple-wallet.ts` · `src/domain/news.ts` |
| En la tarjeta: Google Wallet | `src/domain/google-wallet.ts` · `src/lib/wallet/google-news.ts` |
