# 07 · Web pública

> Página mínima de Punteko mientras el producto es un prototipo. No es una
> landing: existe para que Google Wallet (y quien llegue a `www.punteko.com`)
> vea qué es Punteko y cómo contactar.

## Rutas
| Ruta     | Qué muestra |
|----------|-------------|
| `/`      | Logo, qué es Punteko, contacto y enlace para dueños |
| `/legal` | Aviso legal y política de privacidad de Punteko |

- Públicas, sin login y sin acceso a BD.

## Contenido
De arriba abajo, centrado en la pantalla y sobre el fondo de las páginas de
Punteko (`canvas`):
1. Logo de Punteko, que enlaza a `/`.
2. Frase: "Tarjetas de sellos en Apple Wallet y Google Wallet para fidelizar
   a tus clientes y vender más."
3. Contacto: `contacto@punteko.com`, como enlace `mailto:`.

Abajo, discreto: "¿Tienes un negocio? Entrar", que lleva a `/login`, y
debajo el enlace "Aviso legal y privacidad", que lleva a `/legal`.

- Título de la pestaña: "Punteko".

## Icono y SEO
> Que Punteko se reconozca en la pestaña, en la pantalla de inicio y al
> compartir el enlace, y que Google solo indexe la web pública.

- Icono (pestaña y buscadores): el isotipo del logo, los 6 sellos en círculo
  en cobalto sobre fondo transparente. En la pantalla de inicio del iPhone y
  en la app del panel, el isotipo centrado sobre blanco.
- Descripción de todas las páginas: la frase de `/`.
- Al compartir cualquier enlace de Punteko se ve la imagen "Imagen para
  compartir" (página Logo en Paper, 1200 × 630): logo y frase sobre blanco.
- Indexables solo `/` y `/legal`, y son las únicas en el sitemap. El panel,
  el login y las páginas de `/unete` llevan `noindex`: son de cada negocio y
  de sus clientes, no de Punteko.
- Fuera de producción (`VERCEL_ENV` distinto de `production`), el
  `robots.txt` bloquea todo para que no se indexe staging.

## Aviso legal y privacidad (`/legal`)
> Cumple el art. 10 de la LSSI (quién ofrece la web) y el art. 13 del RGPD
> para los datos de los que Punteko es responsable. Los datos de los
> clientes finales los cubre la política de cada `business`
> (`02-registro-del-cliente.md`), donde Punteko solo es encargado.

- Enlazada desde el pie de `/` y de `/login`.
- Título de la pestaña: "Aviso legal y privacidad | Punteko".
- Misma maqueta que `/unete/{slug}/privacidad`: título, fecha de última
  actualización y secciones.
- Los datos del titular son fijos en el código: no dependen de la BD ni de
  variables de entorno.

### Datos del titular
El titular es una persona física (sin sociedad). Si más adelante se crea una,
solo cambian estos datos.

| Dato                      | Valor |
|---------------------------|-------|
| Nombre completo           | Andrés Alejandro Argote Ballotti |
| DNI o NIE                 | Z1371237M |
| Dirección                 | C. Rioja, 13, 1ºC, Casco Antiguo, 41001 Sevilla |
| Email de contacto         | `contacto@punteko.com` |

- La dirección no es el domicilio particular del titular: es una dirección
  comercial (coworking o domiciliación) con permiso para usarla y donde se
  reciben las notificaciones.

### Secciones
1. **Aviso legal:** nombre completo del titular, DNI o NIE, dirección y email. Punteko ofrece tarjetas
   de sellos en Apple Wallet y Google Wallet para negocios.
2. **Quién es responsable de tus datos:** el titular, para los datos de los
   dueños y de quien escribe al email de contacto.
3. **Qué datos usamos:** el email del dueño, los datos de su negocio y lo
   que se nos envíe por email.
4. **Para qué los usamos:** dar acceso al panel y prestar el servicio
   contratado (base: contrato) y responder a quien nos escribe (base:
   interés legítimo). No enviamos publicidad.
5. **Quién más los recibe:** Supabase (base de datos y acceso), Vercel
   (alojamiento web) y Resend (emails). Si tratan datos fuera del EEE, se
   aplican las garantías del RGPD (cláusulas contractuales tipo o Marco de
   Privacidad de Datos UE-EE. UU.).
6. **Cuánto tiempo los guardamos:** mientras el negocio use Punteko; los
   emails, el tiempo necesario para responder.
7. **Cookies:** solo las técnicas de sesión de Supabase, al entrar en el
   panel. Sin cookies analíticas ni de publicidad, por eso no hay banner de
   consentimiento.
8. **Clientes de un negocio:** si tienes una tarjeta de sellos, sus datos
   los gestiona el negocio; su política está en el reverso de la tarjeta y
   en su página de registro.
9. **Tus derechos:** acceso, rectificación, supresión, limitación,
   portabilidad y oposición, escribiendo al email de contacto; reclamación
   ante la Agencia Española de Protección de Datos (`https://www.aepd.es`).

## Uso en la consola de Google Pay & Wallet
- Web y URL de ayuda: `https://www.punteko.com`.
- Email de soporte: `contacto@punteko.com`.

## Código
| Regla | Archivos |
|---|---|
| Contenido | `src/app/page.tsx` |
| Icono y SEO | `src/app/layout.tsx` · `src/app/icon.svg` · `src/app/apple-icon.png` · `src/app/opengraph-image.png` · `src/app/robots.ts` · `src/app/sitemap.ts` |
| Aviso legal y privacidad | `src/app/legal/page.tsx` · `src/app/legal/lib/holder.ts` · `src/app/legal/ui/LegalNoticeSection/index.tsx` · `src/app/legal/ui/PrivacySections/index.tsx` |
