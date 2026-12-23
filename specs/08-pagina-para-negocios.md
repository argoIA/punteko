# 08 · Página para negocios

> Explica Punteko a un dueño de cafetería o restaurante en un par de minutos:
> qué es, cómo funciona, qué gana hoy, qué viene y cuánto cuesta. No es la
> landing (`07-web-publica.md`): se comparte por enlace después de una visita
> o una conversación. Público: Latinoamérica (primero, Venezuela).

## Ruta
| Ruta        | Qué muestra |
|-------------|-------------|
| `/negocios` | La página completa, de arriba abajo |

- Pública, sin login y sin acceso a BD. Todo el contenido es fijo en el código.
- `noindex` y fuera del sitemap: solo se llega por enlace.
- Título de la pestaña: "Punteko para negocios".
- Mobile first: se diseña a 390 px.

## Tono y léxico
- Para público latinoamericano: "teléfono", nunca "móvil". Tuteo.
- Frases cortas; sin tecnicismos (nada de "pase", "lead", "dashboard").
- Casa Lisa es el negocio de ejemplo. Cada imagen suya lleva la etiqueta
  "Ejemplo": no es un cliente real ni se presenta como tal.

## Contenido
De arriba abajo. En escritorio (≥ 1024 px) el contenido va en un ancho de
1120 px y cada bloque pasa a dos columnas: título a la izquierda y contenido a
la derecha; en móvil, una sola columna. Diseño en Paper, página «Negocios».

Las pantallas de ejemplo (pase, registro, expositor, escáner y pase de Apple
Wallet) son maquetas en HTML y SVG con los datos de Casa Lisa, nunca imágenes:
tienen que verse nítidas a cualquier tamaño.

### 1. Cabecera y portada
- Cabecera: logo de Punteko, que enlaza a `/negocios`, y, debajo, "Para
  negocios".
- Titular: "Tus clientes vuelven más. Y ahora sabes quiénes son." (la segunda
  frase en `primary`).
- Subtítulo: "Tarjetas de sellos en el teléfono de tus clientes, con Apple
  Wallet y Google Wallet. Y avísales de tus novedades con una notificación."
- Botón de WhatsApp (ver Contacto) y, debajo, la frase de la prueba (ver Precio).
- Imagen: la página del pase de Casa Lisa dentro de un teléfono, con la
  etiqueta "Ejemplo".

### 2. Tu tarjeta, con tu marca
- Título: "Tu tarjeta, con tu marca" y "Tu logo, tus colores, tus sellos, tu
  premio y tus reglas. La diseñamos por ti."
- Etiqueta pequeña en negro con el icono de Wallet y "Ejemplo en Apple Wallet", y el pase de Casa Lisa tal
  como lo pinta Apple Wallet: logo, "SELLOS 2/6", tira con las 6 caritas
  (2 selladas), "TE FALTAN 4 PARA · Un tiramisú della casa" y el QR.
- Anotaciones (círculo + línea + texto): "Tu logo", "Tus sellos", "Tu premio",
  "Su QR" y "Tu regla" (señala "1 sello por consumo", debajo del pase).

### 3. Cómo funciona
- En escritorio, a la izquierda: "Cómo funciona" y "Cuatro pasos, sin apps y
  sin aparatos.", fijos mientras las cartas pasan.
- Una pila de cuatro cartas (componente Paso), cada una con su color
  (`--color-step-1` a `--color-step-4`), y debajo "Paso N de 4" con 4 barras:
  1. "Tu cliente escanea el QR de tu mostrador." (el expositor A6 de Casa Lisa,
     tal cual, sin teléfono)
  2. "Deja su nombre y su email en tu página." (el registro, en un teléfono)
  3. "Guarda la tarjeta en su teléfono. Sin apps." (el pase con los botones de
     Apple Wallet y Google Wallet)
  4. "Tú sellas y, al completarla, canjea su premio." (la cámara apuntando al
     pase de Apple Wallet, sobre fondo claro, con "Sello añadido")
- Al hacer scroll, cada carta entra y se apila sobre la anterior, que se
  encoge (scale 0,95) y asoma 12 px; la barra del paso actual se llena
  mientras la carta entra. Solo CSS: cartas `sticky` y animaciones ligadas al
  scroll (`animation-timeline`); donde no hay soporte, se apilan sin escala ni
  relleno animado. Con `prefers-reduced-motion`, una carta debajo de otra.
- En Paper, la página muestra la pila en el paso 3 y el artboard
  «Cómo funciona · fotogramas de la animación» muestra las 4 cartas.

### 4. Por qué Punteko
Lista de icono + frase (en escritorio, dos columnas):
- "**No se pierde:** tu tarjeta va siempre en su teléfono."
- "**Tus clientes, tus contactos:** cada registro te deja su nombre y su email."
- "**Avisa a tus clientes más fieles:** tus novedades llegan al teléfono de
  quienes aceptaron recibirlas." (Las notificaciones de
  `09-notificaciones.md`: hoy llegan a todos los que aceptan promociones, sin
  filtrar por visitas.)
- "**Sin aparatos:** sellas con la cámara de tu teléfono."
- "**Un panel sencillo:** clientes, sellos y canjes del día."
- "**Lista en 1 hora:** diseñamos tu tarjeta por ti."
- "**Soporte directo:** nos escribes por WhatsApp y te respondemos."

### 5. Lo que viene: conoce a tus clientes
Bloque en `primary` con la etiqueta "Próximamente", el título "Lo que viene:
conoce a tus clientes", un boceto del panel ("Tus mejores clientes": nombres,
visitas al mes y, en una columna alineada, las marcas "Fiel" y "Sin venir
30 días") y:
- **Frecuencia:** cada cuánto viene cada cliente y quién lleva tiempo sin volver.
- **Tus mejores clientes:** qué peso tiene cada uno en tu negocio.
- **Campañas por grupos:** promociones para clientes concretos, como quien no
  viene desde hace un mes.
- **Premia la fidelidad:** recompensas recurrentes para tus clientes más fieles.

Nada de esto existe hoy (está en "Fuera de alcance" de `00-producto.md`): la
página lo presenta siempre como "Próximamente" y sin fechas. Los nombres del
boceto son inventados.

### 6. Precio
- Título: "Un precio, sin sorpresas". En escritorio, además: "Solo para los
  10 primeros negocios: tu precio de fundador se queda contigo para siempre."
- Tarjeta de precio (el verde solo vive aquí):
  - Etiqueta: "Precio fundador · 10 primeros negocios".
  - **$20** "/mes por local" y "Precio normal ~~$30~~".
  - "14 días gratis desde tu primer cliente. Sin pagar nada para empezar."
  - "Sin pago de alta y sin permanencia."
  - "Tu precio de fundador, para siempre."
  - "Todo lo que viene, incluido el primer año." (Las novedades que requieran
    un pago a terceros quedan fuera.)
  - "¿Más locales? $10 al mes por cada uno."
  - Botón de WhatsApp.
- La prueba es para los negocios nuevos, también los fundadores. Tienen
  14 días desde el alta para registrar a su primer cliente y, desde ese día,
  otros 14 gratis. El producto no lo controla: el admin lo lleva a mano
  (`10-suscripcion.md`, aplazada).

### 7. Contacto
- Título: "¿Hablamos?" y "Escríbenos y en 1 hora tu tarjeta puede estar lista."
- Botón "Escríbenos por WhatsApp" (fondo `success-text`, logo oficial de
  WhatsApp) → `https://wa.me/34678353913`. Es el mismo botón en la portada,
  el precio y aquí. Debajo, la frase de la prueba.
- El chat se abre con este mensaje ya escrito, que se puede editar antes de
  enviarlo: "Hola, me interesa Punteko para mi negocio. ¿Me puedes dar más
  información?"
- "o escribe a contacto@punteko.com" (`mailto:`).
- Pie: "Aviso legal y privacidad" → `/legal`.

## Fuera de alcance
- Versión en euros o para España.
- Formulario de contacto o alta desde esta página (el alta sigue siendo por
  script, `06-alta-de-negocio.md`).
- Varios locales en el producto: la página anuncia el precio por local
  adicional, pero hoy cada local es una cuenta aparte.

## Código
| Regla | Archivos |
|---|---|
| 1. Cabecera y portada | `src/app/negocios/ui/sections/Hero/index.tsx` |
| 2. Tu tarjeta, con tu marca | `src/app/negocios/ui/sections/BrandedCard/index.tsx` |
| 3. Cómo funciona | `src/app/negocios/ui/sections/HowItWorks/index.tsx` · `src/app/negocios/ui/sections/StepCard/index.tsx` |
| 4. Por qué Punteko | `src/app/negocios/ui/sections/Benefits/index.tsx` |
| 5. Lo que viene | `src/app/negocios/ui/sections/ComingSoon/index.tsx` |
| 6. Precio | `src/app/negocios/ui/sections/Pricing/index.tsx` · `src/app/negocios/ui/sections/PriceCard/index.tsx` · `src/app/negocios/ui/TrialNote/index.tsx` |
| 7. Contacto | `src/app/negocios/ui/sections/Contact/index.tsx` · `src/app/negocios/ui/WhatsAppButton/index.tsx` · `src/lib/site.ts` |
| Maquetas de ejemplo (Casa Lisa) | `src/app/negocios/lib/casa-lisa.ts` |
