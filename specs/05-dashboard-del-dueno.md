# 05 · Dashboard del dueño

> Pasos 1, 3 y 4 del flujo principal de `00-producto.md`: el dueño entra con
> un código por email, ve la actividad del día y sus clientes, y escanea pases para
> sellar y canjear. La pestaña "Notificaciones" se detalla en
> `09-notificaciones.md`.
> Tablas y acceso: ver `01-modelo-de-datos.md`. Sellos y canjes: ver
> `03-reglas-de-negocio.md`. Actualización del pase en el móvil: ver W5 en
> `04-pases-de-wallet.md`.

## Principios
- Pensado para el móvil del dueño, de pie detrás de la barra: botones
  grandes y pocas pantallas.
- Todo el acceso a BD es en servidor. Las lecturas van con la sesión del
  dueño (`authenticated`): RLS garantiza que solo ve los datos de su
  `business`. Sellar y canjear guardan con `service_role`, pero solo después
  de leer el pase con la sesión del dueño y aplicar las reglas del dominio
  (`01-modelo-de-datos.md`).
- Las reglas (R2, R3, R4) las aplica el dominio; el dashboard solo muestra
  el resultado y los errores en lenguaje claro.
- Sellar y canjear es lo que más se hace: la app se abre en el panel y el
  botón "Escanear" está siempre a mano.
- Textos solo en español. Fechas y horas en hora de España (`Europe/Madrid`).

## Rutas
| Ruta                          | Qué muestra | Sesión |
|-------------------------------|-------------|--------|
| `/login`                      | Formulario de email para pedir el código | No |
| `/login/code`                 | Formulario para escribir el código recibido | No |
| `/dashboard`                  | Pantalla inicial. Pestaña "Resumen": resumen y actividad del día | Sí |
| `/dashboard/scan`             | Leer el QR del pase con la cámara y abrir Sellar o Canjear | Sí |
| `/dashboard/customers`        | Pestaña "Clientes": listado de clientes | Sí |
| `/dashboard/notifications`    | Pestaña "Notificaciones": enviar e historial (`09`) | Sí |
| `/dashboard/notifications/new` | Escribir y enviar una notificación (`09`) | Sí |
| `/dashboard/stamp/{pass_id}`  | Confirmar +1 sello en el pase | Sí |
| `/dashboard/redeem/{pass_id}` | Confirmar el canje del premio | Sí |
| `/dashboard/pass/{pass_id}`   | Pase de un cliente desde el listado: estado, histórico y acceso a sellar o canjear | Sí |

- Sin sesión, cualquier ruta de `/dashboard` redirige a `/login`.
- Cada server action del panel (sellar, canjear, escanear, enviar notificaciones) comprueba la sesión
  antes de tocar la BD y, sin ella, redirige a `/login`: las actions son
  endpoints públicos y no pasan siempre por el `proxy`. RLS queda como última
  barrera.
- Con sesión, `/login` y `/login/code` redirigen a `/dashboard`.
- Las rutas antiguas en español (`/entrar`, `/entrar/codigo`, `/panel`,
  `/panel/escanear`, `/panel/clientes`, `/panel/sellar/{pass_id}` y
  `/panel/canjear/{pass_id}`) redirigen de forma permanente a su ruta nueva
  (los atajos antiguos `?accion=sellar` y `?accion=canjear` van a
  `/dashboard/scan`), para no romper la app ya instalada en los móviles de los
  dueños.
- El negocio del dueño es su único `business` y el programa, el `program`
  por defecto (`is_default = true`). Si la cuenta no tiene ninguno de los
  dos, se muestra "Tu cuenta aún no tiene un negocio configurado" y nada más.

## Login (`/login` y `/login/code`)
1. En `/login`, el título "Entra en tu panel", debajo "Te enviaremos un
   código a tu email.", un campo de email (sin espacios y en minúsculas) y
   el botón "Enviar código".
2. Al enviarse el código se pasa a `/login/code`: el título "Ingresa el
   código", debajo "Lo enviamos a {email}", seis casillas (una por dígito)
   y el botón "Entrar". Al completar las seis casillas (al escribir, pegar o
   autocompletar) el código se comprueba solo, sin pulsar "Entrar"; si ya se
   está comprobando, no se vuelve a enviar. Mientras se comprueba, el
   botón muestra un candado que tiembla; si el código es correcto, el candado
   se abre, se crea la sesión (cookies) y se pasa a `/dashboard`; si no,
   el candado se sacude y vuelve "Entrar".

- Título de la pestaña: "Entra en tu panel | Punteko" en `/login` e
  "Ingresa el código | Punteko" en `/login/code`.
- El email y la hora del envío se guardan en una cookie `httpOnly` (ruta
  `/login`, 10 minutos, lo que dura el código); el email nunca va en la URL.
  Así, al recargar `/login/code` se sigue en el paso 2 con la cuenta atrás
  donde iba. Sin esa cookie (caducada o entrando directamente),
  `/login/code` redirige a `/login`. Comprobar y reenviar el código usan
  el email de la cookie, no uno enviado por el navegador. Al entrar se borra.
- Se pide el código a Supabase Auth sin crear usuarios: las cuentas solo
  las crea el admin por script. En Supabase Auth están desactivados los
  registros ("Allow new users to sign up"), en staging y en prod, para que
  nadie cree usuarios llamando directamente a la API de Auth.
- Si el email no tiene cuenta, el paso 1 muestra "No hay ninguna cuenta con
  este email" y no se pasa al paso 2.
- Al editar el email, el error del paso 1 desaparece hasta el siguiente envío.
- El código caduca a los 10 minutos. Si es incorrecto o ha caducado, se
  muestra "El código no es correcto o ha caducado". Al editar el código, el
  error desaparece hasta la siguiente comprobación.
- Supabase exige esperar un minuto entre envíos. Por eso, al llegar al paso 2
  se ve "¿No recibiste un código? Reenviar en 59 s", desactivado, con la
  cuenta atrás de segundo en segundo (sin cero delante; con movimiento, el
  último dígito entra cayendo desde arriba). Al llegar a 0 pasa a "Reenviar
  ahora", que envía otro código al mismo email: mientras se envía muestra
  "Reenviando…" y, al terminar, vuelve la cuenta atrás desde 59. No se
  muestra ningún aviso de éxito. Si el envío falla, se muestra el error
  debajo, en rojo.
- Si en el paso 1 se pide un código antes de que pase el minuto, se muestra
  "Espera un minuto antes de pedir otro código".
- "Cambiar correo electrónico" borra la cookie y vuelve a `/login`.
- Al pie de la página, discreto, el enlace "Aviso legal y privacidad" a
  `/legal` (`07-web-publica.md`), en los dos pasos.
- El email lo envía Supabase Auth con Resend como SMTP. Su plantilla es
  `supabase/templates/login-code.html` y el asunto, "Tu código de
  verificación de Punteko: {{ .Token }}"; se copian a mano en Supabase
  (Authentication → Emails → Templates → Magic link), primero en staging y
  luego en prod. El texto dice "código de verificación", lleva el código en
  el asunto y en una vista previa oculta y avisa de que caduca, para que
  Gmail ofrezca "Copiar código". El logo es `public/email-logo.png`, cargado
  desde `{{ .SiteURL }}`, así que la Site URL de cada proyecto de Supabase
  debe ser su dominio sin barra final.
- La sesión dura lo que dure la de Supabase Auth (se renueva sola); el dueño
  no tiene que volver a entrar cada día.
- "Cerrar sesión" (en el menú del avatar de la cabecera) abre un diálogo
  "¿Quieres cerrar la sesión?", el aviso "Tendrás que pedir un código nuevo
  para volver a entrar", "Cerrar sesión" (rojo) y "Cancelar" (con el foco al
  abrirse). Solo al confirmar se cierra la sesión y se va a `/login`; mientras
  se cierra, "Cerrar sesión" muestra el icono de carga y los dos botones
  quedan desactivados. "Cancelar", Esc o tocar fuera del diálogo lo cierran
  sin cambiar nada.

## App instalable
- La web se puede añadir a la pantalla de inicio del móvil (PWA). Es la misma
  web y la misma cuenta, no una app aparte. La primera vez puede pedir entrar
  de nuevo.
- Al abrirla desde el icono se ve `/dashboard`, sin la barra del navegador.
- Nombre "Punteko", icono de Punteko y solo en vertical.
- Al mantener pulsado el icono (donde el móvil lo permita) aparece el atajo
  "Escanear" (`/dashboard/scan`).
- El contenido respeta la muesca y la barra de inicio del móvil: nada queda
  tapado ni se sale de la pantalla.
- La barra de estado del móvil usa el color de fondo de la app.
- No funciona sin conexión: no hay service worker ni caché propia.
- iPhone puede volver a pedir permiso de cámara cada vez que se abre la app;
  es una limitación de iOS.

### Cámara en la app instalada
- Mientras la cámara está abierta, la pantalla no se apaga sola.
- Si el dueño sale de la app (o se bloquea el móvil) con la cámara abierta,
  la cámara se cierra; al volver, se reabre sola, sin recargar.

## Panel: cabecera y pestañas
- Cabecera común a `/dashboard`, `/dashboard/customers` y
  `/dashboard/notifications`, a todo el ancho de
  la pantalla: logo de Punteko a la izquierda; a la derecha, pegados al borde,
  el botón principal "Escanear" (a `/dashboard/scan`) y el avatar del
  `business` (sus iniciales sobre un degradado azul).
- El logo lleva a `/dashboard` en todas las pantallas del panel que lo
  muestran. En el login lleva a `/`.
- Al tocar el avatar se abre un menú con el nombre del `business`, el email
  del dueño y "Cerrar sesión" (en rojo). Esc o tocar fuera lo cierran.
- En móvil (menos de 768 px), "Escanear" también flota abajo a la derecha,
  fijo al hacer scroll, para tenerlo a mano con el pulgar.
- Las pestañas y el contenido del panel ocupan como máximo 1120 px, centrados.
- Debajo, tres pestañas dentro de una barra gris (la actual, en blanco): "Resumen"
  (`/dashboard`, la que se abre por defecto), "Clientes" (`/dashboard/customers`)
  y "Notificaciones" (`/dashboard/notifications`).
- En pantallas grandes (1024 px o más), las pestañas van apiladas en una
  columna a la izquierda, bajo el logo, para tenerlas pegadas al borde de la
  pantalla táctil. Al cambiar de pestaña, el fondo blanco de la actual se
  desliza en vertical hasta la nueva (sin movimiento si el sistema pide
  reducir el movimiento).

## Pestaña "Resumen" (`/dashboard`)
- Título "Resumen de hoy" y, debajo, la fecha de hoy en hora de España
  (p. ej. "miércoles, 9 de diciembre").

"Hoy" es desde las 00:00 hasta ahora, en hora de España. Se calcula al
cargar la página; para ver datos nuevos se recarga.

### Resumen
Cuatro tarjetas de métrica. Cada una tiene una etiqueta, una cifra grande y
un detalle debajo:

| Etiqueta | Cifra | Detalle |
|----------|-------|---------|
| Sellos dados | `stamp` de pases de su `business` con `created_at` de hoy | "Último: HH:MM" del sello más reciente de hoy |
| Canjes | `redemption` de pases de su `business` con `created_at` de hoy | "Último: HH:MM" del canje más reciente de hoy |
| Clientes nuevos | `customer` de su `business` con `created_at` de hoy | "Último: HH:MM" del alta más reciente de hoy |
| Por canjear | `pass` del programa por defecto con `stamp_count >= N` (estado actual, no solo de hoy) | "De {total de customer} clientes" |

- Si una de las tres primeras no tiene nada hoy: cifra 0 y "Aún ninguno hoy".
- Mientras cargan, las tarjetas y la tabla muestran un esqueleto del mismo
  tamaño, para que la página no salte al llegar los datos.

### Actividad
- Una tabla con los sellos, los canjes y las altas de hoy, mezclados, del más
  reciente al más antiguo. Columnas: Hora, Acción y Cliente.
  - Sello: icono gris, "Sello", `customer.name` y debajo
    "Tarjeta {stamp_count}/{N}" con los sellos que tenía su pase justo después
    de ese sello (`stamp.stamp_count`), no los actuales.
  - Canje: icono azul, "Canje", `customer.name` y debajo `reward.description`.
  - Alta: icono verde, "Alta", `customer.name` y debajo `customer.email`.
- Tocar una fila abre `/dashboard/pass/{pass_id}`.
- Si no hay actividad: "Aún no hay actividad hoy".

## Pestaña "Clientes" (`/dashboard/customers`)
- Un buscador filtra por nombre o email (sin distinguir
  mayúsculas ni acentos).
- Título "Clientes" y, debajo, el número total de clientes ("48 clientes",
  "1 cliente").
- Una tabla con una fila por `customer` de su `business`, del más reciente al
  más antiguo:

| Columna | Valor |
|---------|-------|
| Cliente | `customer.name` y, debajo, `customer.email` (en el móvil y en escritorio) |
| Promociones | Punto verde y "Acepta" si `customer.marketing_consent_at` no es null; si no, punto gris y "No acepta" |
| Tarjeta | `"{stamp_count}/{N}"` de su `pass` del programa por defecto. Con la tarjeta completa, delante va un círculo azul con el icono de regalo |
| Premios | Número total de `redemption` de ese `pass` |

- Mientras cargan los clientes se ve un esqueleto con la misma forma y alto
  de fila que la tabla, para que la página no salte al llegar los datos.

- Tocar una fila abre `/dashboard/pass/{pass_id}`. Así se puede sellar o canjear
  también sin escanear (p. ej. si el QR no se lee).
- Sin paginación: se muestran todos. Si no hay clientes, la tabla muestra
  "Aún no tienes clientes" y, debajo, "Comparte el QR de `/unete/{slug}`".

## Escanear (`/dashboard/scan`)
- Se abre directamente la cámara trasera del móvil a pantalla completa, que lee
  QR de forma continua. No hay que elegir antes entre sellar y canjear: lo
  decide el pase. Arriba a la derecha, al alcance del pulgar, el botón
  "Salir" (a `/dashboard`).
- En el centro, un marco de cuatro esquinas indica dónde poner el QR y,
  debajo, un mensaje en una píldora que siempre dice qué está pasando:
  - Sin leer nada: esquinas blancas y "Apunta la cámara al QR de la tarjeta".
  - Al leer un QR: las esquinas laten y se muestra el loader de sellos con
    "Buscando cliente…".
  - Tarjeta encontrada: esquinas en verde y el nombre del cliente durante
    600 ms; después se abre Sellar o Canjear.
  - Error: esquinas en rojo que vibran una vez y el mensaje del error; a los
    3 s vuelve al estado inicial. Se sigue escaneando.
  - Si el sistema pide reducir el movimiento, no hay animaciones.
- Errores:
  - Si su contenido no es un uuid → "Este QR no es una tarjeta de
    {business.name}".
  - Si el pase no existe o no es de su `business` → "Esta tarjeta no es de tu
    negocio".
  - Si el pase no está completo y tiene un sello de hace menos de 60 min (R2)
    → "Ya sellaste a {customer.name} hace {minutos} min".
- Si no hay error, `pass.scannedAction(now)` decide a dónde ir: pase completo
  (`stamp_count >= N`) → `/dashboard/redeem/{uuid}`; si no →
  `/dashboard/stamp/{uuid}`.
- Si el navegador no da permiso de cámara: el aviso "Necesitamos la cámara
  para leer las tarjetas" con "Actívala en los ajustes del móvil y vuelve a
  intentarlo." y el botón "Volver al panel" (a `/dashboard`).

## Pantallas de un pase
Las tres rutas de un pase (`/dashboard/stamp/{pass_id}`,
`/dashboard/redeem/{pass_id}` y `/dashboard/pass/{pass_id}`) dan 404 con "Esta
tarjeta no es de tu negocio" si el `pass` no existe o no pertenece a un
`customer` de su `business` (RLS no lo devuelve).

El premio es el `reward` del programa (en el MVP hay uno; si hubiera
varios, el más antiguo, como en W1). Si el negocio quiere dar a elegir, lo
dice el propio texto, p. ej. "Café con leche o con leche vegetal".

### Sellar (`/dashboard/stamp/{pass_id}`)
- Arriba, "SELLAR TARJETA" y `customer.name` (para comprobar que es la tarjeta
  correcta). Debajo, el progreso de sellos: "{stamp_count} de {N} sellos" y N
  casillas (hasta 5 en una fila; con más, dos filas iguales) con las selladas
  en azul y la siguiente con borde discontinuo, que es donde caerá el sello.
- Siempre es 1 sello, sin selector de cantidad: R2 no permite más de un
  sello cada 60 minutos.
- Botón "Dar 1 sello a {customer.name}": aplica `pass.addStamp(now)` (R2) con
  `now` = hora del servidor, se guarda y se lanza W5. Mientras se envía, el
  botón muestra el loader con "Dando sello a {customer.name}…", queda
  desactivado (evita el doble toque) y "Cancelar" también.
- Debajo, "Cancelar": vuelve a la cámara sin cambiar nada.

| Resultado | Aviso | Mensaje | Acción ofrecida |
|-----------|-------|---------|-----------------|
| Aceptado | Éxito (✓ verde) | "Sello añadido a {customer.name}" y "Ahora tiene {stamp_count} de {N} sellos.", con el progreso y el sello nuevo resaltado | — |
| Aceptado y completa el pase | Premio (regalo) | "¡Tarjeta completa, {customer.name}!" y "La próxima vez que venga puede canjear {reward.description}.", con el progreso | — |
| `StampCooldownError` | Error | "Ya sellaste a {customer.name} hace {minutos} min" y "Último sello: {fecha y hora de `last_stamp_at`}." | — |
| `PassFullError` | Premio | "Esta tarjeta ya está completa" y "{customer.name} tiene {stamp_count} de {N} sellos. El siguiente paso es canjear el premio." | "Canjear premio" (a `/dashboard/redeem/{pass_id}`) |
| Conflicto de concurrencia | Error | "No se ha podido sellar la tarjeta de {customer.name}" y "La tarjeta ha cambiado mientras tanto. Vuelve a intentarlo." | "Reintentar" |

### Canjear (`/dashboard/redeem/{pass_id}`)
- Arriba, "CANJEAR PREMIO" y `customer.name`. Como protagonista, el premio:
  el regalo, "PREMIO" y `reward.description`. Debajo, "Tiene {stamp_count} de
  {N} sellos. Al canjear, su tarjeta vuelve a 0."
- Botón "Dar premio a {customer.name}": aplica
  `pass.redeem(reward)` (R3, R4), se guarda y se lanza W5. Esta pantalla ya es
  la confirmación: no hay un segundo aviso. Mientras se envía, el botón
  muestra el loader con "Dando premio a {customer.name}…" y
  "Cancelar" queda desactivado.
- Debajo, "Cancelar": vuelve a la cámara sin cambiar nada.

| Resultado | Aviso | Mensaje | Acción ofrecida |
|-----------|-------|---------|-----------------|
| Aceptado | Premio | "{reward.description} para {customer.name}" y "Premio canjeado. Su tarjeta vuelve a 0 sellos." | — |
| `NotEnoughStampsError` | Error | "{customer.name} todavía no tiene los sellos suficientes para canjear el premio" y "Tiene {stamp_count} de {N} sellos." | — |
| Conflicto de concurrencia | Error | "No se ha podido canjear el premio de {customer.name}" y "La tarjeta ha cambiado mientras tanto. Vuelve a intentarlo." | "Reintentar" |

### Tras sellar o canjear
- La pantalla muestra el resultado con un aviso (icono, título y texto) y,
  al sellar, el estado actualizado del pase.
- Botón principal "Escanear siguiente": vuelve a la cámara
  (`/dashboard/scan`). Botón secundario "Volver al panel" (a `/dashboard`).
- Si la tabla ofrece una acción, es el botón principal y "Escanear siguiente"
  pasa a ser el secundario.
- Si falla la actualización en Apple o Google (W5), se muestra el resultado
  igualmente: el sello o el canje ya está guardado.

### Pase desde el listado (`/dashboard/pass/{pass_id}`)
- Es la alternativa cuando el QR no se lee: se llega tocando un cliente en
  `/dashboard/customers` o una fila de la actividad de hoy.
- Muestra `customer.name`, los sellos `"{stamp_count} / {N}"` (con N
  casillas, marcadas las que tiene), el premio `"{N} sellos =
  {reward.description}"` y el histórico del pase (sellos y canjes con fecha
  y hora, del más reciente al más antiguo).
- Dos botones: "Sellar" (a `/dashboard/stamp/{pass_id}`) y "Canjear premio" (a
  `/dashboard/redeem/{pass_id}`).

## Fuera de alcance
- Cuentas de empleados, varios negocios o programas en la UI.
- Editar o borrar clientes desde el dashboard (lo hace el admin a mano).
- Deshacer un sello o un canje.
- Exportar clientes, gráficas o estadísticas de otros periodos (solo hay
  el resumen de hoy).
- Editar el `program` o el `reward`.
- Login con contraseña u otros proveedores.
- Escanear sin cámara (introducir el código a mano): la alternativa es
  buscar al cliente en el listado.
- Sellar más de 1 sello a la vez (lo impide R2).

## Código
| Regla | Archivos |
|---|---|
| Rutas: sesión y redirecciones | `src/proxy.ts` · `src/lib/auth/require-owner-session.ts` · `next.config.ts` · `src/app/(owner)/dashboard/not-found.tsx` |
| Login | `src/app/(owner)/login/actions.ts` · `src/app/(owner)/login/page.tsx` · `src/app/(owner)/login/code/page.tsx` · `src/app/(owner)/login/ui/EmailForm/index.tsx` · `src/app/(owner)/login/ui/CodeForm/index.tsx` · `src/app/(owner)/login/ui/ResendButton/index.tsx` · `src/domain/email.ts` · `src/domain/resend-countdown.ts` · `src/lib/auth/login-code-cookie.ts` · `supabase/templates/login-code.html` |
| App instalable | `public/punteko.webmanifest` · `src/app/(owner)/layout.tsx` |
| Cámara en la app instalada | `src/app/(owner)/dashboard/scan/lib/use-qr-scanner.ts` · `src/app/(owner)/dashboard/scan/lib/use-wake-lock.ts` |
| Panel: cabecera y pestañas | `src/app/(owner)/dashboard/(tabs)/layout.tsx` · `src/app/(owner)/dashboard/(tabs)/ui/navigation/PanelTabs/index.tsx` · `src/app/(owner)/dashboard/(tabs)/ui/navigation/ScanFab/index.tsx` · `src/app/(owner)/dashboard/(tabs)/ui/profile/OwnerProfile/index.tsx` · `src/app/(owner)/dashboard/(tabs)/ui/profile/ProfileMenu/index.tsx` · `src/app/(owner)/dashboard/(tabs)/ui/profile/LogoutDialog/index.tsx` · `src/app/(owner)/dashboard/actions.ts` |
| Pestaña "Resumen": resumen | `src/app/(owner)/dashboard/(tabs)/page.tsx` · `src/app/(owner)/dashboard/(tabs)/ui/summary/TodaySummaryCards/index.tsx` · `src/lib/today/today-summary.ts` · `src/domain/today.ts` |
| Pestaña "Resumen": actividad | `src/app/(owner)/dashboard/(tabs)/ui/activity/TodayActivityTable/index.tsx` · `src/app/(owner)/dashboard/(tabs)/ui/activity/ActivityRow/index.tsx` · `src/lib/today/today-activity.ts` |
| Pestaña "Clientes" | `src/app/(owner)/dashboard/(tabs)/customers/page.tsx` · `src/app/(owner)/dashboard/(tabs)/customers/ui/CustomersTable/index.tsx` · `src/app/(owner)/dashboard/(tabs)/customers/ui/CustomerRow/index.tsx` · `src/lib/customers/list-customers.ts` |
| Escanear | `src/app/(owner)/dashboard/scan/page.tsx` · `src/app/(owner)/dashboard/scan/actions.ts` · `src/app/(owner)/dashboard/scan/ui/Scanner/index.tsx` · `src/app/(owner)/dashboard/scan/lib/scan-state.ts` |
| Sellar | `src/app/(owner)/dashboard/stamp/[passId]/page.tsx` · `src/app/(owner)/dashboard/stamp/[passId]/actions.ts` · `src/lib/passes/find-owner-pass.ts` |
| Canjear | `src/app/(owner)/dashboard/redeem/[passId]/page.tsx` · `src/app/(owner)/dashboard/redeem/[passId]/actions.ts` · `src/lib/passes/find-owner-pass.ts` |
| Tras sellar o canjear | `src/components/pass/PassResultMessage/index.tsx` · `src/components/pass/PassResultActions/index.tsx` · `src/components/pass/pass-result.ts` |
| Pase desde el listado | pendiente |
