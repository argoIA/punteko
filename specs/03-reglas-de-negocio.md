# 03 · Reglas de negocio

> Detalle de R1–R5 de `00-producto.md`. Viven en `src/domain/`, sin
> dependencias de Next ni de Supabase, y se prueban con TDD: cada test
> referencia su regla (`it("R2: ...")`).
> Campos y tablas: ver `01-modelo-de-datos.md`.

## Principios
- Las reglas viven en la entidad que tiene los datos: el `pass` decide si
  acepta un sello o un canje (`pass.addStamp(now)`, `pass.redeem(reward)`).
- El dominio no lee el reloj: recibe `now` como parámetro. En producción,
  `now` es la hora del servidor, nunca la del móvil del dueño.
- Una operación rechazada no cambia nada: ni el `pass` ni el histórico.
- Cada sello o canje aceptado inserta su evento (`stamp` / `redemption`) y
  actualiza el `pass` en la misma transacción.

## R1 · Regla para ganar un sello
- `program.earn_rule` es solo texto que se muestra en la tarjeta
  (p. ej. "1 sello por cada café").
- El sistema no la valida: el dueño decide al escanear si el cliente se ha
  ganado el sello. No hay importes ni productos en el modelo.

## R2 · Cooldown de 60 minutos
- Un `pass` acepta un sello si `last_stamp_at` es null o han pasado
  **60 minutos o más** desde `last_stamp_at`.
- Si no, se rechaza con `StampCooldownError`, que indica los minutos que
  faltan (redondeados hacia arriba). El dashboard no los muestra.
- Un pase completo (`stamp_count >= N`, con N = `program.stamps_required`)
  no acepta más sellos: se rechaza con `PassFullError` y el dashboard pide
  canjear primero. Esta comprobación va antes que la del cooldown.
- Al aceptar: `stamp_count + 1`, `last_stamp_at = now`, se crea un `stamp`.
- Canjear no reinicia ni modifica el cooldown.

| `stamp_count` | `last_stamp_at` | `now`  | Resultado |
|---------------|-----------------|--------|-----------|
| 0             | null            | 10:00  | Acepta |
| 3             | 10:00           | 10:59  | Rechaza, falta 1 min |
| 3             | 10:00           | 11:00  | Acepta |
| N             | 10:00           | 12:00  | Rechaza, pase completo |

## R3 · Canjear requiere ≥ N sellos
- N = `program.stamps_required`.
- Un `pass` acepta un canje si `stamp_count >= N`.
- Si no, se rechaza con `NotEnoughStampsError`, que indica los sellos que
  faltan.
- El `reward` debe pertenecer al mismo `program` que el `pass`; si no, se
  rechaza con `RewardNotInProgramError`.

## R4 · El canje registra el premio y deja el pase en 0
- Al aceptar un canje se crea una `redemption` con su `reward_id` y el pase
  queda con `stamp_count = 0`.
- Como un pase nunca supera N sellos (R2), al canjear no se pierde ninguno.
- `last_stamp_at` no cambia.
- Un canje = un `reward`. Para canjear otro hay que volver a llegar a N.

## R5 · Un pase por cliente y programa
- Un `customer` tiene como máximo un `pass` por `program`.
- Si al registrarse ya existe un `pass` para ese `customer` y `program`, se
  reutiliza: no se crea otro ni se reinician sus sellos.
- La BD lo garantiza con `unique (customer_id, program_id)`; el dominio
  decide reutilizar en vez de fallar. Cómo se identifica al `customer`
  (email del `business`) se detalla en la spec del registro.

## Concurrencia
Dos escaneos casi simultáneos del mismo pase no pueden saltarse R2 ni R3.
La escritura en BD es condicional sobre el estado leído (p. ej. `update ...
where id = $1 and stamp_count = $leído`); si no actualiza ninguna fila, la
operación se rechaza y el dashboard pide reintentar.

## Fuera de alcance
- Caducidad de sellos o de pases.
- Deshacer un sello o un canje (el histórico es inmutable).
- Límites diarios distintos de R2, varios premios por canje.

## Código
| Regla | Archivos |
|---|---|
| R1 | `src/domain/wallet-card.ts` |
| R2 | `src/domain/pass.ts` |
| R3 | `src/domain/pass.ts` · `supabase/migrations/20261204205540_create_save_redemption.sql` |
| R4 | `src/domain/pass.ts` · `supabase/migrations/20261204205540_create_save_redemption.sql` |
| R5 | `src/domain/customer.ts` · `supabase/migrations/20261203161010_add_register_customer_function.sql` |
| Concurrencia | `supabase/migrations/20261204205538_create_save_stamp.sql` · `supabase/migrations/20261204205540_create_save_redemption.sql` |
