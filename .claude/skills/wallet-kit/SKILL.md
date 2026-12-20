---
name: wallet-kit
description: Crea el Wallet Kit de una marca a partir de su Instagram y su producto estrella. El primer contacto es un DM de Instagram con un mockup del iPhone con su tarjeta de sellos en Apple Wallet; el lienzo en Claude Design y el PDF solo si el negocio los pide. Úsala cuando el usuario diga "vamos a crear un wallet kit para…", "hazme el wallet kit de…" o quiera diseñar la tarjeta de un negocio nuevo para enseñársela.
---

# Wallet Kit

El Wallet Kit es lo que se le enseña al negocio antes del alta: cómo se verá su tarjeta de sellos. Habla en español. Ve paso a paso y espera el OK del usuario en cada uno.

**Primer contacto: solo un DM de Instagram con el mockup del iPhone** (pasos 1 a 5). Es más rápido y más visual que una presentación, y un DM se ve más que un correo. El lienzo y el PDF (pasos 6 y 7) se hacen solo si el negocio pide más detalle.

Todo lo de una marca vive en `clients/{slug}/wallet-kit/` (fuera de git):

| Archivo | Qué es |
|---|---|
| `kit.json` | Textos, colores y números del kit |
| `logo.svg` | Logo en vectorial, con `viewBox` |
| `stickers.py` | El dibujo de los sellos |

El ejemplo completo está en `examples/coffee-market/` (junto a este archivo). Cópialo como punto de partida. Los scripts están en `scripts/`. Ejecútalos con `python3` sin `-I`, porque importan `common.py` de su carpeta.

## 1. Datos de partida
Pide lo que falte, de una vez:
- Instagram de la marca.
- Foto de su producto estrella: será el sello.
- Premio, número de sellos (por defecto 6) y nombre del programa (Google lo muestra como título; si no tienen uno, propón algo como «Club Milhojas»).
- Nombre de un cliente de ejemplo para el QR.

## 2. Analizar el Instagram
- Ábrelo con Claude in Chrome (Brave), como dice el CLAUDE.md global. Haz zoom a la foto de perfil y mira varias publicaciones (empaques, local, productos) para sacar logo, colores y estilo.
- Usa siempre el logo oficial, nunca un calco a ojo. Si el usuario no te pasa el archivo, sácalo de la foto de perfil a resolución completa (suele ser de 1080 px):
  - Toma la imagen cuyo `alt` es «Foto del perfil de {cuenta}» y descárgala con `fetch` desde la página. No busques `profile_pic_url_hd` en el HTML: esa es la foto de la cuenta con la que está iniciada la sesión, no la de la marca.
  - Muéstrala a 540 px CSS en la pestaña y guárdala con `zoom` y `save_to_disk` (sale a 1080 px). Cópiala a `clients/{slug}/wallet-kit/logo-instagram.png`.
  - Si el logo es de formas planas, vectorízalo en la página con un `canvas`: traza el contorno píxel a píxel, simplifícalo (Ramer–Douglas–Peucker, ~1 px) y toma el color medio real. Guárdalo en `logo.svg` y usa ese color como acento.
- Solo el logo: no añadas el nombre escrito al lado salvo que el usuario lo pida.
- Mira quién es el dueño o CEO y quién es su público (bio, publicaciones, prensa, país). De eso depende qué tarjetas asoman en el mockup (paso 4). Ejemplo: Frozé tiene dueña mexicana, y en México gustan mucho las tarjetas premium.
- Elige el fondo de la tarjeta a partir de la marca (por ejemplo, negro si el logo es minimalista) y un color de acento sacado del logo. Proponlo en una línea y espera el OK.

## Lenguaje de marca (siempre)
La coherencia con el lenguaje de la marca es lo más importante del kit. Todo el texto (`kit.json`, lienzo y PDF) habla como habla la marca:
- Usa sus propias palabras para el producto, el premio y el programa, sacadas de su Instagram (bio, publicaciones, empaques). Ejemplo: Frozé llama «froze» a su producto, así que nunca «tarrina», «helado» ni «vaso».
- Antes de enseñar textos, haz una lista corta de sus términos (producto, premio, eslogan) y úsala en `stampName`, `stampsTitle`, `stampsCaptions`, `tagline`, `rewardDescription`, `logoDescription`, `benefits`, `stampLineApple` y `stampLineGoogle` (estas dos sustituyen las frases fijas de «sticker» en las páginas del iPhone y de Android).
- Revisa el PDF buscando palabras genéricas que la marca no usa y cámbialas.

## 3. Dibujar los sellos
El sello es el producto estrella dibujado como sticker coleccionable. Escribe `stickers.py` con la misma interfaz que el ejemplo: `VIEWBOX`, `TILTS`, `ORDER`, `ID_KEYS`, `VARIANTS`, `filled(ref)` y `empty(ref)`. Usa las ayudas de `scripts/hand_drawn.py`.

Reglas que el usuario ya pidió (no las repitas como pregunta):
- Que parezca dibujado a mano, no hecho con IA: bordes irregulares (`wobble`), curvas suaves, nada de bloques ni cubos («se ve Minecraft»).
- Colores reales sacados de la foto del producto, con textura: motas, láminas, brillos.
- 2D ilustrado con un poco de volumen, como la foto, con contorno oscuro cálido.
- Borde blanco troquelado de sticker (`sticker_frame`), sombra suave y un reflejo leve.
- Tres formas distintas del producto, cada una con su giro (`TILTS`), alternadas por hueco (`ORDER`).
- El hueco vacío copia la silueta y el giro del sticker que lo va a llenar (`empty_slot`), con borde punteado.

Si el usuario lo quiere realista, no lo dibujes: recorta el producto de una foto real con fondo liso y úsalo como `<image>` sobre los elementos que sí dibujas (ver `clients/froze/wallet-kit/stickers.py`). Para otros sabores, recolorea la misma foto por luminancia.

Revisa siempre el resultado tú mismo antes de enseñarlo:
```
python3 .claude/skills/wallet-kit/scripts/preview_stickers.py clients/{slug}/wallet-kit {scratchpad}/preview.svg
qlmanage -t -s 1200 -o {scratchpad} {scratchpad}/preview.svg
```
Lee el PNG: arriba salen las formas en grande y abajo la franja a tamaño real (unos 70 px por sello). Tiene que leerse bien a tamaño real. Itera hasta que el usuario lo apruebe.

## 4. Mockup del iPhone
```
python3 .claude/skills/wallet-kit/scripts/build_mockup.py clients/{slug}/wallet-kit {scratchpad}/mockup.html
"/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=3 --window-size=560,1000 --virtual-time-budget=8000 --screenshot=clients/{slug}/{slug}-wallet-iphone.png "file://{scratchpad}/mockup.html"
```
- La tarjeta de la marca va abierta en Apple Wallet, con los sellos de `demoStamps`.
- Abajo asoman solo dos tarjetas reales, con su nombre y nada más (sin chips, números ni iconos): dejan claro que es el Wallet y sitúan a la marca. Elige el juego en `kit.json` con `"mockupCards"` según el dueño y su público (paso 2):
  - `"premium"` (por defecto): J.P. Morgan Reserve y American Express Centurion. Para marcas aspiracionales y dueños a los que les gustan las tarjetas premium, como en México.
  - `"joven"`: Revolut Metal y N26 Metal. Para público joven y marcas más desenfadadas, solo en Europa.
  - `"venezuela"`: Banesco y Mercantil, con el diseño de sus tarjetas reales. Para negocios de Venezuela.
- Son marcas reales: la imagen es solo para el DM o el correo privado al negocio, nunca para anuncios, web o redes.
- Léela con `Read` y mándala con `SendUserFile`.

## 5. Mensaje de Instagram
Lo que engancha es la primera línea: es lo único que se ve en la vista previa de «Solicitudes». Tiene que hacer pensar «¿cómo que mi producto en Apple Wallet?».
- Manda primero la imagen y después el texto. La vista previa enseña el último mensaje, y una foto sale solo como «Envió una foto».
- Primera línea: el gancho, con el producto en las palabras de la marca. Ejemplo: «Tu frozé, ahora en Apple Wallet».
- Nada de presentarse al principio («Hola, soy Andrés de…»): eso va después, si va.
- Luego, dos o tres líneas: qué es (cada visita suma un sello y al completar la tarjeta, el premio), una ventaja para el negocio (conocer a sus clientes, premiar a los que más vienen, que vuelvan más seguido), que es una propuesta y todo se ajusta, y una pregunta corta para que respondan.
- La pregunta final es el siguiente paso real de la venta, como «¿Les interesan más detalles?». Nunca prometas algo que aún no existe, como «¿Te la enseño funcionando?».
- Nada de frases genéricas («de la casa», «cortesía de la casa»): el premio con su nombre del menú.

### Cuidados con Instagram
Instagram bloquea los DMs a cuentas que no te siguen si los toma como spam: el mensaje sale con un ícono rojo y no explica por qué.
- Antes de escribir, sigue a la marca y dale like a un par de publicaciones.
- No copies y pegues el mismo texto en varios negocios: cambia al menos la primera línea.
- Pocos DMs a desconocidos por día.
- Si un mensaje no sale, no reintentes: cada intento alarga el bloqueo. Revisa Configuración → Estado de la cuenta y espera de 24 a 48 horas.

### Plan B: WhatsApp
Si el DM no sale, escribe al WhatsApp del negocio (bio, web o tienda de pedidos). Ahí la imagen sí llega.
- Manda primero la imagen y después el texto, con un «¡Hola!» delante del gancho.
- Suele ser el número de pedidos: añade al final que se lo pasen a quien lleva el negocio.

## 6. Lienzo en Claude Design (solo si lo piden)
- Llama a `guide` con `intent: "design"` y crea el lienzo con `create_from_type` y el título «{Marca}, Wallet Kit».
- Genera los artboards en el scratchpad:
  ```
  python3 .claude/skills/wallet-kit/scripts/build_canvas.py clients/{slug}/wallet-kit {scratchpad}/canvas/project
  ```
  Salen: Apple Wallet en el iPhone, la tarjeta como componente (con Tweaks de sellos), sellos, estados, Google Wallet en detalle y el acceso rápido de Google.
- Publica `canvas.json` y todos los `.dc.html` con `publish_files` (modo `patch`, `as: project/<archivo>`). Pasa el enlace.
- El detalle de Google copia una captura real de Casa Lisa en Android. El acceso rápido de Google es aproximado (no hay captura): dilo y no lo metas en el PDF.
- Para cambios, toca `kit.json`, `logo.svg` o `stickers.py`, vuelve a generar y publica. Si el usuario editó el lienzo a mano, lee antes el artboard y respeta sus cambios.

## 7. PDF del Wallet Kit (solo si lo piden)
```
python3 .claude/skills/wallet-kit/scripts/build_kit.py clients/{slug}/wallet-kit {scratchpad}/kit.html
"/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="clients/{slug}/wallet-kit-{slug}-punteko.pdf" "file://{scratchpad}/kit.html"
```
- Un solo archivo: `clients/{slug}/wallet-kit-{slug}-punteko.pdf`.
- Páginas: portada, ventajas del programa de fidelidad, iPhone, Android, sellos, estados y contacto.
- La última página siempre es la de contacto («¿Te interesa? Hablemos»), con el WhatsApp y el correo de Punteko (`PUNTEKO_WHATSAPP` y `PUNTEKO_EMAIL` en `scripts/common.py`), enlazados para que se puedan tocar desde el PDF. Así, si el cliente lo revisa días después, sabe cómo escribirnos.
- Léelo con `Read` página por página (textos cortados, líneas que dejan una palabra sola, solapes). Corrige y vuelve a exportar. Luego mándalo con `SendUserFile`.

### Estilo del PDF (ya aprobado)
- Títulos en Manrope y texto en Inter, que son las fuentes de Punteko. Dentro de las tarjetas, la fuente de cada Wallet: SF en Apple y Google Sans en Google.
- Arriba de cada página solo el logo de la marca, sin texto.
- Fondo negro por defecto. Si la tarjeta destaca más sobre blanco (p. ej. un rojo vivo), pon `"pdfTheme": "light"` en `kit.json`: páginas blancas y el color de la tarjeta como acento del texto, porque el acento claro no se lee sobre blanco. Para otro fondo de página, añade `"pdfPaper"` (p. ej. el crema de la marca); si el color de la tarjeta es claro, fija el acento del texto con `"pdfAccent"`.
- Nada en mayúsculas salvo lo que el propio Wallet pone así («SELLOS»). Rótulos en minúscula normal.
- Sin el punto medio «·» como separador: separa en dos líneas o dos párrafos.
- Pasos numerados con el número solo, en el color de acento, sin círculo.
- Abajo a la derecha, «Hecho con» y el logo de Punteko en pequeño.
- Español latino neutro: «celular», «sticker», «negocio», «cortesía de la casa». Nada de «móvil», «pegatina», «local» ni «corre por la casa». Los términos propios de la marca mandan sobre estos (ver «Lenguaje de marca»).
- La página de ventajas va muy resumida: cuatro ideas con título y dos líneas cada una. Adapta los textos de `benefits` en `kit.json` a la marca y su premio.

## 8. Cierre
- Recuérdale al usuario que el alta real se hace con la skill `onboard-business`.
- Avísale de que hoy `pnpm admin:create-stamp-images` repite un mismo dibujo en todos los huecos: las tres formas con giro de este kit necesitan exportar antes las imágenes de la franja (`stamps-{n}.png`) desde este diseño.
