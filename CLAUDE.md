# CLAUDE.md

## Qué es
Sistema de fidelidad con tarjetas de sellos en Apple Wallet y Google Wallet para cafeterías y restaurantes. MVP.

## Fuente de verdad
- Las specs en `/specs` mandan. Lee `specs/00-producto.md` y la spec de la tarea antes de tocar código.
- Si cambia un comportamiento, actualiza la spec en el MISMO commit.
- Nada que esté en "Fuera de alcance" de `00-producto.md` sin preguntarme.
- Usa los nombres del glosario de `00-producto.md`. Specs en español; código en inglés.

## Stack
Next.js (App Router, última versión) · TypeScript estricto · Tailwind · Supabase (Postgres + Auth) · Resend (SMTP del código de acceso) · Vitest · Vercel

## Comandos
- `pnpm dev`: desarrollo
- `pnpm test`: tests (Vitest)
- `pnpm lint` / `pnpm typecheck`
- `pnpm build`: debe pasar antes de cada commit

## Forma de trabajar
1. Orden: spec → plan → código.
   - La spec (qué y por qué) vive en `/specs`. Si la tarea cambia un comportamiento que no está en ninguna spec, para y pregúntame antes de seguir.
   - El plan (cómo: archivos, pasos, tests) es por tarea y no se guarda. Propónmelo y espera mi OK antes de escribir código.
2. Una tarea = un cambio pequeño = un commit. Mensajes de commit en inglés con Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`), p. ej. `feat: add stamp cooldown`. Haz los commits en `staging` (se despliega en https://staging.punteko.com con el Supabase de staging); no crees ramas nuevas a menos que te lo pida. `main` es producción (https://www.punteko.com, Supabase `punteko_prod`): no admite push directo y solo recibe PRs desde `staging`. Las migraciones se aplican primero a staging y luego a prod.
3. TDD para la lógica de dominio (sellos, cooldown, canjes, generación del pase). Tests en inglés; cada test referencia su regla: `it("R2: rejects a second stamp within 60 min")`. No hace falta TDD para la UI.
4. Lógica de dominio en `src/domain/`, sin dependencias de Next ni de Supabase.
5. Gestor de paquetes: pnpm (nunca npm ni yarn). No añadas dependencias sin preguntarme.
6. Nunca subas secretos al repo; usa `.env.local` y documenta las variables en `.env.example`.
7. Nunca escribas comentarios en el código, bajo ningún concepto. El código debe explicarse solo con buenos nombres.
8. KISS: la solución más simple que funcione. Nada de abstracciones, capas ni generalizaciones que la tarea no necesite.
9. Tell, don't ask: dile al objeto qué hacer en vez de pedirle su estado y decidir fuera. Las reglas de negocio viven en la entidad que tiene los datos (p. ej. `pass.addStamp(now)`, no `if (pass.lastStampAt …) pass.stamps++`).
10. Archivos pequeños: máximo 150 líneas (los tests no cuentan) y un componente por archivo. Única excepción: el componente que una `page.tsx` envuelve en `<Suspense>` puede vivir en ella.
11. Carpetas de componentes:
    - Cada componente tiene su carpeta en PascalCase con un `index.tsx` (`Button/index.tsx`). Los helpers que solo usa ese componente van dentro de su carpeta (`Button/button-class.ts`).
    - Los reutilizables van en `src/components/`, agrupados por familia en carpetas en minúsculas cuando las hay (`icons/`, `pass/`, `stamp/`, `form/`, `tabs/`).
    - Los de una sola ruta van en `ui/` dentro de la ruta. Si forman un subgrupo, en su subcarpeta en minúsculas (`ui/preview/IphonePreview/index.tsx`).
    - Los hooks, estados y helpers `.ts` de una ruta van en `lib/` dentro de la ruta.
    - Los archivos de Next (`page.tsx`, `layout.tsx`, `actions.ts`, `route.ts`, `not-found.tsx`) se quedan en la raíz de la ruta.
12. Cada spec termina con una sección `## Código` (tabla regla → archivos que la implementan). Si mueves, renombras o borras un archivo, busca su ruta en `specs/` y corrígela en el mismo commit; si implementas algo nuevo, añádelo a la tabla.
13. Nunca cambies los estilos de focus por defecto del navegador (nada de `outline-*`, `focus:*` ni `focus-visible:*` para rediseñarlo).
14. Colores: usa siempre los tokens que ya existen en Paper (`--color-success-*`, `--color-danger-*`, `--color-primary`, etc.). No los cambies ni crees colores nuevos sin preguntarme. Radix Colors (https://www.radix-ui.com/colors) solo como referencia si hace falta un color que aún no tenga token.

## Rediseño (UI/UX)
- El sistema de diseño vive en Paper, en el archivo "Punteko — Sistema de diseño" (páginas Fundamentos, Componentes y una por pantalla). Usa siempre sus tokens.
- Mobile first: cada componente y cada pantalla se diseña primero a 390 px.
- En Paper, cada componente va en su propio artboard de la página Componentes, con el nombre del componente.
- Los estados de los componentes usan los nombres estándar de CSS/HTML, en Paper y en código: `default`, `hover`, `active` (pulsado), `focus-visible` (sin rediseñar, ver regla 13), `disabled`, y además `loading` y `invalid` cuando apliquen. Nada de nombres propios como «pulsado» o «enviando».
- Flujo por página, en este orden y esperando mi OK en cada paso:
  1. Análisis: lista los componentes que necesita la página, cuáles ya existen en Paper y en `src/components/`, y cuáles faltan o hay que cambiar.
  2. Componentes: diseña en Paper un componente a la vez, con sus estados. No pases al siguiente hasta que lo apruebe.
  3. Página: diseña la página en Paper solo con componentes ya aprobados.
  4. Código: refactoriza la página para que use esos componentes (plan → OK → código). Si cambia algún texto o comportamiento, actualiza la spec en el mismo commit.

## Estructura
```
specs/        specs del producto (fuente de verdad)
src/app/      rutas Next.js
src/components/  componentes de UI reutilizables (Componente/index.tsx)
src/app/**/ui/   componentes de una sola ruta
src/app/**/lib/  hooks y helpers de una sola ruta
src/domain/   reglas de negocio puras (testeadas)
src/lib/      clientes: supabase, wallet, email
supabase/     migraciones
```
