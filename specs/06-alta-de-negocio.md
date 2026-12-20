# 06 · Alta de negocio (script de admin)

> Paso 1 del flujo principal de `00-producto.md`: el admin da de alta
> `account`, `business`, `program` y `reward` por script.
> Tablas: ver `01-modelo-de-datos.md`. Login del dueño: ver `05-dashboard-del-dueno.md`.

## Uso
```
pnpm admin:create-business ruta/al/negocio.json
```
- Se ejecuta en local con Node (TypeScript sin compilar) y el cliente
  `service_role` de Supabase.
- Variables: `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SECRET_KEY` y
  `APP_URL`, leídas de `.env.local` si existe o del entorno.
- Ejemplo de entrada: `scripts/business.example.json`.

### En producción
```
pnpm admin:create-business:prod ruta/al/negocio.json
```
- Mismo script, contra el Supabase de prod (`punteko_prod`). Vercel no
  interviene: solo sirve la web.
- Lee las variables de `.env.prod` (local, fuera de git) y falla si no
  existe. Solo necesita `NEXT_PUBLIC_SUPABASE_URL` y `SUPABASE_SECRET_KEY`
  de `punteko_prod` y `APP_URL=https://www.punteko.com`.
- No se llama `.env.production.local` porque Next.js carga ese archivo en
  `pnpm build` y `pnpm start`, y el servidor local usaría la BD de prod.
- Se da de alta primero en staging, se prueba la tarjeta en el móvil y
  luego se repite en prod con el mismo JSON.

### Skill de onboarding
`.claude/skills/onboard-business` guía el alta completa con un agente:
datos, imágenes, Cloudinary, vista previa de la tarjeta en HTML (fuera de
la BD, en `clients/{slug}/preview.html`), alta en staging y alta en prod.

## Entrada (JSON)
| Campo                      | Destino |
|----------------------------|---------|
| `ownerEmail`               | `auth.users.email` y `account.email` (se guarda en minúsculas) |
| `business.name`            | `business.name` |
| `business.slug`            | `business.slug` |
| `business.buttonColor`     | `business.button_color` (opcional; por defecto `#171717`) |
| `business.legalName`       | `business.legal_name` |
| `business.legalAddress`    | `business.legal_address` |
| `program.name`             | `program.name` |
| `program.stampsRequired`   | `program.stamps_required` |
| `program.earnRule`         | `program.earn_rule` |
| `program.logoUrl`          | `program.logo_url` |
| `program.stampImagesUrl`   | `program.stamp_images_url` (opcional) |
| `program.backgroundColor`  | `program.background_color` |
| `program.foregroundColor`  | `program.foreground_color` |
| `reward.description`       | `reward.description` |

- El logo (PNG) y las imágenes de los sellos se suben antes a mano a
  Cloudinary, en una carpeta por negocio; el JSON lleva sus URLs.
- Esas URLs tienen que empezar por `https://res.cloudinary.com/da8ybzkit/`:
  la BD rechaza cualquier otra, así que el script falla al dar de alta y no
  cuando el primer cliente pide su pase. El servidor descarga esas imágenes
  para el `.pkpass`, y así nunca descarga de otro sitio.

## Imágenes de los sellos
```
pnpm admin:create-stamp-images vacio.svg sellado.svg 6 carpeta/de/salida
```
- A partir de dos dibujos cuadrados (el sello vacío y el sellado) genera
  `stamps-0.png` … `stamps-{N}.png`, de 1125×432 px y fondo transparente.
- En Cloudinary, el Public ID de cada imagen debe ser
  `punteko/clients/{slug}/stamps-{n}`, sin sufijo aleatorio.

## Qué hace
1. Crea el usuario en `auth.users` con el email ya confirmado.
2. Crea la `account` con el `id` de ese usuario.
3. Crea el `business`.
4. Crea el `program` con `is_default = true`.
5. Crea el `reward`.

- Si un paso falla, borra el usuario de Auth (la cascada borra todo lo
  demás), muestra el error y termina con código distinto de 0. No queda nada
  a medias.
- Email ya existente, `slug` repetido o colores que no son `#rrggbb` en
  minúsculas: fallan por las restricciones de la BD y no se crea nada.
- Si todo va bien, imprime los ids creados y la URL `{APP_URL}/unete/{slug}`.

## Código de acceso
- El script no envía ningún email. El dueño entra en `/login` y pide su
  código (caduca, así que mandarlo al crear la cuenta no sirve si el
  onboarding es otro día).

## Código
| Regla | Archivos |
|---|---|
| Uso y qué hace | `scripts/create-business.mts` · `scripts/business.example.json` |
| Imágenes de los sellos | `scripts/create-stamp-images.mts` |
| Skill de onboarding | `.claude/skills/onboard-business/SKILL.md` |
