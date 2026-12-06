---
name: onboard-business
description: Da de alta un negocio nuevo en Punteko (cuenta del dueño, negocio, programa y premio) en staging y en prod, con vista previa de la tarjeta antes de tocar la BD. Úsala cuando el usuario quiera onboardear, dar de alta o crear un cliente/negocio nuevo.
---

# Onboarding de un negocio

Guía el alta completa de `specs/06-alta-de-negocio.md`. Habla en español. Ve paso a paso y no pases al siguiente sin terminar el anterior. Nada se escribe en la BD hasta el paso 6.

## 1. Datos del negocio
Pide los datos al usuario (puede dictarlos en cualquier orden) y escribe `clients/{slug}.json` con la forma de `scripts/business.example.json`. `clients/` está fuera de git.

| Campo | Regla |
|---|---|
| `ownerEmail` | Email del dueño; con él entra en `/entrar`. Se guarda en minúsculas |
| `business.name` | Nombre del negocio |
| `business.slug` | `^[a-z0-9]+(-[a-z0-9]+)*$`, único. URL pública `/unete/{slug}` |
| `business.buttonColor` | Opcional, `#rrggbb` en minúsculas. Botón de `/unete/{slug}` |
| `business.legalName` | Nombre o razón social del responsable de los datos (sale en su política de privacidad) |
| `business.legalAddress` | Dirección del responsable |
| `program.name` | Título de la tarjeta |
| `program.stampsRequired` | Entero > 0 |
| `program.earnRule` | Texto: cómo se gana un sello |
| `program.logoUrl` | PNG en Cloudinary (paso 3) |
| `program.stampImagesUrl` | Carpeta de Cloudinary de los sellos (paso 3), sin barra final |
| `program.backgroundColor` / `foregroundColor` | `#rrggbb` en minúsculas, con buen contraste |
| `reward.description` | Texto del premio |

- Sin `legalName` y `legalAddress` la política de privacidad da 404: no los dejes vacíos.
- Comprueba que el slug no existe ya (abre `{APP_URL}/unete/{slug}` en staging: debe dar 404).
- Antes de seguir, enséñale al usuario el JSON completo.

## 2. Imágenes
- Pide el logo (PNG) y los dos dibujos cuadrados del sello: vacío y sellado (SVG). Guárdalos en `clients/{slug}/`. Si no tiene dibujos, se hacen sobre la plantilla de la carita de Casa Lisa (`clients/casa-lisa/empty.svg` y `stamped.svg`) con sus colores.
- Genera las imágenes de los sellos:
  ```
  pnpm admin:create-stamp-images clients/{slug}/empty.svg clients/{slug}/stamped.svg {stampsRequired} clients/{slug}/stamps
  ```

## 3. Cloudinary (lo hace el usuario)
- Dile que suba el logo y `stamps-0.png` … `stamps-{N}.png` a la carpeta `punteko/clients/{slug}`.
- El Public ID de cada sello debe ser exactamente `punteko/clients/{slug}/stamps-{n}`: Cloudinary añade un sufijo aleatorio al subir y hay que quitarlo en la ficha de cada imagen.
- Cuando diga que está, pon `logoUrl` y `stampImagesUrl` en el JSON y comprueba con `curl -sI` que el logo y todos los `stamps-{n}.png` responden 200. Si alguno falla, díselo y espera.

## 4. Vista previa (sin BD)
- Copia `preview-template.html` (junto a este archivo) a `clients/{slug}/preview.html` y sustituye `__CARD_JSON__` por un JSON con: `businessName`, `programName`, `stampsRequired`, `earnRule`, `logoUrl`, `stampImagesUrl`, `rewardDescription`, `backgroundColor`, `foregroundColor`, `slug`, `appUrl` (`https://www.punteko.com`) y `customerName` (un nombre de ejemplo).
- Captúrala con Brave en modo headless (la extensión de Chrome no abre `file://`):
  ```
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=8000 --window-size=1150,1900 --screenshot=clients/{slug}/preview.png "file://$PWD/clients/{slug}/preview.html"
  ```
- Mira tú la captura (logo, sellos, colores, textos) y luego mándasela al usuario con `SendUserFile`.
- Pide su OK. Si quiere cambios, corrige el JSON o las imágenes y repite desde el paso que toque.
- Recuérdale que es una aproximación: la prueba real es el móvil tras el paso 5.

## 5. Alta en staging
```
pnpm admin:create-business clients/{slug}.json
```
- Usa `.env.local` (Supabase de staging).
- Si falla, no queda nada a medias (el script borra lo creado). Lee el error, corrige y repite.
- Pide al usuario que pruebe en `https://staging.punteko.com/unete/{slug}`: registrarse, añadir la tarjeta a Apple y Google Wallet, sellar y canjear desde el panel.

## 6. Alta en prod
- Requiere `.env.prod` en la raíz con `NEXT_PUBLIC_SUPABASE_URL` y `SUPABASE_SECRET_KEY` de `punteko_prod` y `APP_URL=https://www.punteko.com`. Si no existe, pide al usuario que lo cree desde el panel de Supabase. Nunca leas ni muestres la clave.
- Enséñale un resumen (email del dueño, negocio, slug, programa, sellos, premio, URLs de imágenes) y espera su OK explícito para prod. El OK de staging no vale para prod.
  ```
  pnpm admin:create-business:prod clients/{slug}.json
  ```

## 7. Verificación y siguientes pasos
- Comprueba que `https://www.punteko.com/unete/{slug}` y `/unete/{slug}/privacidad` responden 200.
- Da al usuario:
  - La URL para el QR del local: `https://www.punteko.com/unete/{slug}`.
  - Lo que tiene que hacer el dueño: entrar en `https://www.punteko.com/entrar` con su email, pedir el código, añadir la web a la pantalla de inicio y hacer el primer escaneo.
- Si Google Wallet aún no tiene acceso de publicación, avisa de que los clientes con Android no podrán guardar la tarjeta hasta que Google lo apruebe.
