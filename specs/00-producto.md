# 00 · Producto

> Fuente de verdad del producto. Ninguna otra spec puede contradecirla.
> Specs en español; todo nombre de código (entidades, tablas, campos) en inglés.

## Glosario (lenguaje del dominio)
| Concepto       | Código        | Definición |
|----------------|---------------|------------|
| Cuenta         | `account`     | Perfil del dueño. 1:1 con `auth.users` (Supabase). |
| Negocio        | `business`    | Un local. Tiene nombre y `slug` (URL pública `/unete/{slug}`). |
| Programa       | `program`     | Plantilla de la tarjeta: sellos necesarios, logo, colores, textos. |
| Premio         | `reward`      | Lo que se obtiene al completar los sellos. Solo texto. |
| Cliente final  | `customer`    | Lead del negocio. NO hace login (no está en `auth.users`). |
| Pase           | `pass`        | La tarjeta de un `customer` en un `program`: sellos actuales + QR. |
| Sello          | `stamp`       | Evento: +1 sello en un pase. |
| Canje          | `redemption`  | Evento: se canjea un `reward`; el pase vuelve a 0 sellos. |
| Notificación   | `notification` | Mensaje corto que el dueño envía por Wallet a los clientes que aceptan promociones. |

## Problema
Cafeterías y restaurantes pequeños usan tarjetas de sellos en papel:
se pierden, no viven en el móvil y el negocio no obtiene el contacto del cliente.

## Solución (MVP)
Tarjeta de sellos digital en Apple Wallet y Google Wallet, con registro del
cliente (lead) y un dashboard simple para el negocio.

## Actores
- **Dueño:** login con un código por email. Ve clientes, sellos y canjes. Escanea pases
  para sellar y canjear. Envía notificaciones. Una sola cuenta por negocio, sin empleados.
- **Cliente final:** se registra desde el QR del local y guarda el pase en Wallet.
- **Admin (yo):** da de alta `account`, `business`, `program` y `reward` por script.

## Flujo principal
1. Admin crea la cuenta por script (`specs/06`) → el dueño pide su código en `/login`.
2. Cliente escanea el QR (`/unete/{slug}`) → formulario (nombre, apellido(s), email,
   consentimiento RGPD, promociones opcional) → se crean `customer` + `pass`
   en el programa por defecto → añade el pase a Wallet.
3. Cliente consume → el dueño escanea el pase → se crea un `stamp`.
4. Pase llega a N sellos → el dueño canjea un `reward` → se crea una
   `redemption` y el pase vuelve a 0.
5. El dueño envía una `notification` → llega a la tarjeta de los clientes que
   aceptan promociones (`specs/09`).

## Modelo
```
auth.users ─1:1─ account
account    ─1:N─ business
business   ─1:N─ program
business   ─1:N─ customer
business   ─1:N─ notification
program    ─1:N─ reward
program    ─1:N─ pass
customer   ─1:N─ pass        (único por customer + program)
pass       ─1:N─ stamp
pass       ─1:N─ redemption  (cada una referencia su reward)
```
- MVP: 1 account = 1 business = 1 program. La UI muestra 1 reward; el modelo admite varios.
- La BD es la fuente de verdad. Apple y Google solo renderizan el `pass`.
  - Google Wallet: `program` ≈ `LoyaltyClass`, `pass` ≈ `LoyaltyObject`.
  - Apple Wallet: cada `pass` genera su `.pkpass` a partir del `program`.

## Reglas clave (detalle en specs/03)
- R1. La regla para ganar un sello es texto en la tarjeta; decide el empleado.
- R2. Máx. 1 `stamp` por `pass` cada 60 min.
- R3. Solo se puede canjear si el pase tiene ≥ N sellos.
- R4. Cada `redemption` registra el `reward` canjeado y deja el pase en 0.
- R5. Un `customer` tiene como máximo 1 `pass` por `program`.

## Fuera de alcance (MVP)
- Promociones por email; programar notificaciones o elegir a qué clientes se envían
- Puntos por importe, niveles, UI de varios premios
- Editor de tarjetas, alta self-service de negocios
- Cuentas de empleados, varios locales
- Cobros (Stripe), analíticas (el dashboard solo muestra el resumen de hoy), integración con TPV
- Pedir el cumpleaños o el teléfono del cliente: sin un uso hoy, solo añaden fricción
  y el RGPD pide recoger solo los datos necesarios

## Métrica de éxito
- Hito 1 (semana del 30 nov – 4 dic): producto funcional en producción y
  onboarding iniciado con 1 negocio real en Sevilla.
- Hito 2 (semana del 7 – 11 dic): ese negocio usándolo con clientes reales.

## Stack
Next.js (última) · TypeScript · Tailwind · Supabase (BD + Auth) ·
Resend (SMTP del código de acceso) · Vitest · Vercel

## Cabeceras de seguridad
Todas las rutas responden con:

| Cabecera | Valor | Para qué |
|----------|-------|----------|
| `X-Frame-Options` | `DENY` | Nadie puede meter nuestras páginas en un marco (clickjacking) |
| `Content-Security-Policy` | `frame-ancestors 'none'` | Lo mismo, en navegadores modernos. Sin más directivas por ahora |
| `X-Content-Type-Options` | `nosniff` | El navegador no adivina el tipo de los archivos |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Al salir a otra web solo se envía el dominio, no la URL con el `pass.id` |
| `Permissions-Policy` | `camera=(self), microphone=(), geolocation=()` | Cámara solo para el escáner del panel; micrófono y ubicación desactivados |

## Código
| Regla | Archivos |
|---|---|
| R1–R5 | ver `03-reglas-de-negocio.md` |
| Cabeceras de seguridad | `next.config.ts` |
