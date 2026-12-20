# 01 · Modelo de datos

> Tablas, campos y RLS. Deriva del apartado "Modelo" de `00-producto.md`.
> Las tablas propias de Wallet (registros de dispositivos de Apple, etc.) se
> definen en `04-pases-de-wallet.md`.

## Convenciones
- Postgres (Supabase), esquema `public`. Nombres en inglés, `snake_case`, tablas en singular.
- PK `id uuid default gen_random_uuid()`, salvo `account` (su `id` es el de `auth.users`).
- Toda tabla tiene `created_at timestamptz not null default now()`.
- FK con `on delete cascade`: borrar un `customer` borra sus pases, sellos y canjes (derecho de supresión RGPD).

## Tablas

### `account`
| Campo   | Tipo | Notas |
|---------|------|-------|
| `id`    | uuid | PK, FK → `auth.users.id` |
| `email` | text | not null |

### `business`
| Campo        | Tipo | Notas |
|--------------|------|-------|
| `id`         | uuid | PK |
| `account_id` | uuid | FK → `account`, not null |
| `name`       | text | not null |
| `slug`       | text | not null, unique, `^[a-z0-9]+(-[a-z0-9]+)*$`. URL pública `/unete/{slug}` |
| `button_color` | text | not null, hex `#rrggbb`, default `#171717`. Fondo del botón de `/unete/{slug}`; no afecta a la tarjeta |
| `legal_name` | text | null. Nombre o razón social del responsable en la política de privacidad |
| `legal_address` | text | null. Dirección del responsable en la política de privacidad |

### `program`
| Campo              | Tipo    | Notas |
|--------------------|---------|-------|
| `id`               | uuid    | PK |
| `business_id`      | uuid    | FK → `business`, not null |
| `name`             | text    | not null. Título de la tarjeta |
| `stamps_required`  | int     | not null, `> 0`. La N de R3 |
| `earn_rule`        | text    | not null. Texto de la regla para ganar un sello (R1) |
| `logo_url`         | text    | not null. PNG. Empieza por `https://res.cloudinary.com/da8ybzkit/` (`check`) |
| `stamp_images_url` | text    | null. Carpeta pública con las imágenes de los sellos (`04`, W1); null si la tarjeta solo muestra texto. Si no es null, empieza por `https://res.cloudinary.com/da8ybzkit/` (`check`) |
| `background_color` | text    | not null, hex `#rrggbb` |
| `foreground_color` | text    | not null, hex `#rrggbb` |
| `is_default`       | boolean | not null, default false. Un único `true` por `business` (índice único parcial) |

### `reward`
| Campo         | Tipo | Notas |
|---------------|------|-------|
| `id`          | uuid | PK |
| `program_id`  | uuid | FK → `program`, not null |
| `description` | text | not null. P. ej. "Un café gratis" |

### `customer`
| Campo                 | Tipo        | Notas |
|-----------------------|-------------|-------|
| `id`                  | uuid        | PK |
| `business_id`         | uuid        | FK → `business`, not null |
| `name`                | text        | not null |
| `email`               | text        | not null. Se guarda en minúsculas |
| `consent_accepted_at` | timestamptz | not null. Momento del consentimiento RGPD |
| `marketing_consent_at` | timestamptz | null. Momento en que aceptó recibir promociones; null si no |
| | | unique (`business_id`, `email`) |

### `pass`
| Campo           | Tipo        | Notas |
|-----------------|-------------|-------|
| `id`            | uuid        | PK. Es el contenido del QR del pase |
| `customer_id`   | uuid        | FK → `customer`, not null |
| `program_id`    | uuid        | FK → `program`, not null |
| `stamp_count`   | int         | not null, default 0, `>= 0`. Sellos actuales |
| `last_stamp_at` | timestamptz | null. Para el cooldown de R2 |
| `updated_at`    | timestamptz | not null, default now(). Cambia con cada sello, canje y notificación; Apple Wallet lo usa para saber si el pase cambió |
| | | unique (`customer_id`, `program_id`) → R5 |

### `stamp`
| Campo         | Tipo | Notas |
|---------------|------|-------|
| `id`          | uuid | PK |
| `pass_id`     | uuid | FK → `pass`, not null |
| `stamp_count` | int  | not null, `> 0`. Sellos con los que quedó el pase tras este sello; no cambia después |

### `redemption`
| Campo       | Tipo | Notas |
|-------------|------|-------|
| `id`        | uuid | PK |
| `pass_id`   | uuid | FK → `pass`, not null |
| `reward_id` | uuid | FK → `reward`, not null |

### `notification`
| Campo             | Tipo | Notas |
|-------------------|------|-------|
| `id`              | uuid | PK |
| `business_id`     | uuid | FK → `business`, not null |
| `message`         | text | not null, de 1 a 120 caracteres (`check`) → N1 |
| `sent_on`         | date | not null. Día del envío en hora de España |
| `recipient_count` | int  | not null, `> 0`. A cuántos clientes se envió |
| | | unique (`business_id`, `sent_on`) → N2 |

`stamp` y `redemption` son un histórico inmutable: no se editan ni se borran
(salvo por cascada). `pass.stamp_count` y `pass.last_stamp_at` son el estado
actual; cada sello o canje inserta su evento y actualiza el `pass` en la misma
transacción.

## Acceso y RLS
RLS activado en todas las tablas. Cinco vías de acceso:

| Quién | Cliente | Qué puede hacer |
|-------|---------|-----------------|
| Dueño (con sesión) | `authenticated` | Solo leer los datos de su `business` |
| Sellar y canjear desde el panel | servidor con `service_role` | `save_stamp` y `save_redemption`, solo después de leer el pase con la sesión del dueño (RLS confirma que es suyo) y aplicar las reglas del dominio |
| Enviar notificaciones desde el panel | servidor con `service_role` | `save_notification`, solo después de leer el `business` con la sesión del dueño y aplicar las reglas del dominio |
| Página pública `/unete/{slug}` | servidor con `service_role` | Leer `business`/`program` por `slug`; crear `customer` + `pass` |
| Script de admin | `service_role` | Todo |

- El rol `anon` no tiene ninguna política ni ningún permiso sobre las tablas y
  secuencias de `public` (tampoco en las que se creen después): el navegador
  del cliente final nunca toca la BD. Así, aunque una política de RLS fallara,
  `anon` seguiría sin poder leer ni escribir nada.
- `service_role` ignora RLS; solo se usa en servidor.

Políticas para `authenticated` (dueño = `business.account_id = auth.uid()`):

| Tabla        | select | insert | update | delete |
|--------------|--------|--------|--------|--------|
| `account`    | `id = auth.uid()` | — | — | — |
| `business`   | suyo | — | — | — |
| `program`    | de su `business` | — | — | — |
| `reward`     | de un `program` suyo | — | — | — |
| `customer`   | de su `business` | — | — | — |
| `pass`       | de un `customer` suyo | — | — | — |
| `stamp`      | de un `pass` suyo | — | — | — |
| `redemption` | de un `pass` suyo | — | — | — |
| `notification` | de su `business` | — | — | — |

`authenticated` no tiene permisos de escritura en ninguna tabla de `public`
(tampoco en las que se creen después) ni puede ejecutar `save_stamp`,
`save_redemption` ni `save_notification`: solo `service_role`. Así, quien robe la sesión de un dueño
solo puede leer; para sellar, canjear o enviar notificaciones tiene que pasar por el servidor, que
siempre aplica las reglas.

Las reglas de negocio (R2, R3, R4, N1, N2, N4) no viven en RLS: las aplica el
dominio (`src/domain/`) y se detallan en `03` y `09`. RLS solo garantiza que cada
dueño ve únicamente los datos de su `business`.

## Código
| Regla | Archivos |
|---|---|
| Tablas | `supabase/migrations/20261201111829_create_model_tables.sql` · `supabase/migrations/20261218171842_create_notification.sql` |
| Acceso y RLS | `supabase/migrations/20261203142027_add_owner_rls_policies.sql` · `supabase/migrations/20261207174628_revoke_anon_table_privileges.sql` · `supabase/migrations/20261207180105_restrict_program_image_urls.sql` · `supabase/migrations/20261207180935_make_owner_role_read_only.sql` |
