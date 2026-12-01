# 05 · Dashboard del dueño

> Pasos 1, 3 y 4 del flujo principal de `00-producto.md`: el dueño entra con
> magic link, ve sus clientes y escanea pases para sellar y canjear.
> Tablas y acceso: ver `01-modelo-de-datos.md`. Sellos y canjes: ver
> `03-reglas-de-negocio.md`. Actualización del pase en el móvil: ver W5 en
> `04-pases-de-wallet.md`.

## Principios
- Pensado para el móvil del dueño, de pie detrás de la barra: botones
  grandes y pocas pantallas.
- Todo el acceso a BD es en servidor con la sesión del dueño
  (`authenticated`): RLS garantiza que solo toca los datos de su `business`.
- Las reglas (R2, R3, R4) las aplica el dominio; el dashboard solo muestra
  el resultado y los errores en lenguaje claro.
- Textos solo en español. Fechas y horas en hora de España (`Europe/Madrid`).

## Rutas
| Ruta                        | Qué muestra | Sesión |
|-----------------------------|-------------|--------|
| `/entrar`                   | Formulario de email para pedir el magic link | No |
| `/auth/callback`            | Recibe el magic link, crea la sesión y redirige a `/panel` | No |
| `/panel`                    | Listado de clientes | Sí |
| `/panel/escanear`           | Cámara para leer el QR de un pase | Sí |
| `/panel/pase/{pass_id}`     | Pase de un cliente: sellar y canjear | Sí |

- Sin sesión, cualquier ruta de `/panel` redirige a `/entrar`.
- Con sesión, `/entrar` redirige a `/panel`.
- El negocio del dueño es su único `business` y el programa, el `program`
  por defecto (`is_default = true`). Si la cuenta no tiene ninguno de los
  dos, se muestra "Tu cuenta aún no tiene un negocio configurado" y nada más.

## Login (`/entrar`)
- Un campo de email (sin espacios y en minúsculas) y el botón "Enviarme el
  enlace".
- Se pide el magic link a Supabase Auth sin crear usuarios: las cuentas solo
  las crea el admin por script.
- Siempre se muestra "Si tu email tiene una cuenta, te hemos enviado un
  enlace para entrar", exista o no la cuenta, para no revelar qué emails
  están registrados.
- El email lo envía Supabase Auth con Resend como SMTP.
- `/auth/callback` canjea el enlace por una sesión (cookies) y redirige a
  `/panel`. Si el enlace es inválido o ha caducado, vuelve a `/entrar` con
  "El enlace ha caducado. Pide uno nuevo".
- La sesión dura lo que dure la de Supabase Auth (se renueva sola); el dueño
  no tiene que volver a entrar cada día.
- Botón "Salir" en el `/panel`: cierra la sesión y lleva a `/entrar`.

## Listado de clientes (`/panel`)
- Arriba: nombre del `business` y botón principal "Escanear" (a
  `/panel/escanear`).
- Un buscador filtra por nombre, email o teléfono (sin distinguir
  mayúsculas ni acentos).
- Una fila por `customer` de su `business`, del más reciente al más antiguo:

| Dato | Valor |
|------|-------|
| Cliente | `customer.name` |
| Contacto | `customer.email` y `customer.phone` |
| Sellos | `"{stamp_count} / {N}"` de su `pass` del programa por defecto |
| Canjes | Número de `redemption` de ese `pass` |
| Último sello | `pass.last_stamp_at` (o "—") |
| Alta | `customer.created_at` (fecha) |

- Tocar una fila abre `/panel/pase/{pass_id}`. Así se puede sellar o canjear
  también sin escanear (p. ej. si el QR no se lee).
- Sin paginación: se muestran todos. Si no hay clientes: "Aún no tienes
  clientes. Comparte el QR de `/unete/{slug}`".

## Escanear (`/panel/escanear`)
- Abre la cámara trasera del móvil y lee QR de forma continua.
- Al leer un QR:
  - Si su contenido es un uuid → se va a `/panel/pase/{uuid}`.
  - Si no → "Este QR no es una tarjeta de {business.name}" y se sigue
    escaneando.
- Si el navegador no da permiso de cámara: "Necesitamos la cámara para leer
  las tarjetas. Actívala en los ajustes del navegador", y un enlace al
  listado de clientes como alternativa.

## Pase de un cliente (`/panel/pase/{pass_id}`)
- 404 con "Esta tarjeta no es de tu negocio" si el `pass` no existe o no
  pertenece a un `customer` de su `business` (RLS no lo devuelve).
- Muestra: `customer.name`, los sellos `"{stamp_count} / {N}"` (con N
  casillas, marcadas las que tiene), el premio `"{N} sellos = {reward.description}"`
  y el histórico del pase (sellos y canjes con fecha y hora, del más reciente
  al más antiguo).
- El `reward` es el del programa (en el MVP hay uno; si hubiera varios, el
  más antiguo, como en W1).
- Dos acciones: "Sellar" y "Canjear premio". Debajo, "Escanear otra
  tarjeta" (a `/panel/escanear`).

### Sellar
- Botón principal mientras el pase no está completo.
- Al pulsarlo se aplica `pass.addStamp(now)` (R2) con `now` = hora del
  servidor, se guarda y se lanza W5.
- Mientras se envía, el botón queda desactivado (evita el doble toque).

| Resultado | Mensaje |
|-----------|---------|
| Aceptado | "Sello añadido: {stamp_count} / {N}" |
| Aceptado y completa el pase | "¡Tarjeta completa! Ya puede canjear {reward.description}" |
| `StampCooldownError` | "Ya se selló hace poco. Podrás volver a sellar en {minutos} min" |
| `PassFullError` | "La tarjeta está completa: canjea el premio antes de sellar" |
| Conflicto de concurrencia | "La tarjeta ha cambiado mientras tanto. Vuelve a intentarlo" |

### Canjear
- Solo activo si `stamp_count >= N`; si no, se muestra desactivado con
  "Faltan {N - stamp_count} sellos".
- Pide confirmación porque no se puede deshacer: "¿Canjear
  {reward.description} para {customer.name}? La tarjeta volverá a 0 sellos".
- Al confirmar se aplica `pass.redeem(reward)` (R3, R4), se guarda y se
  lanza W5.

| Resultado | Mensaje |
|-----------|---------|
| Aceptado | "Premio canjeado. La tarjeta vuelve a 0 sellos" |
| `NotEnoughStampsError` | "Faltan {sellos} sellos para canjear" |
| Conflicto de concurrencia | "La tarjeta ha cambiado mientras tanto. Vuelve a intentarlo" |

- Tras cualquier acción, la página muestra el estado actualizado del pase.
- Si falla la actualización en Apple o Google (W5), el dashboard muestra el
  resultado igualmente: el sello o el canje ya está guardado.

## Fuera de alcance
- Cuentas de empleados, varios negocios o programas en la UI.
- Editar o borrar clientes desde el dashboard (lo hace el admin a mano).
- Deshacer un sello o un canje.
- Exportar clientes, estadísticas o gráficas.
- Enviar promociones o notificaciones.
- Editar el `program` o el `reward`.
- Login con contraseña u otros proveedores.
- Escanear sin cámara (introducir el código a mano): la alternativa es
  buscar al cliente en el listado.
