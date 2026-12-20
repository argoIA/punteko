# 10 · Suscripción

> **Aplazada: no construir.** El admin lleva a mano las pruebas, los avisos y las
> bajas. Es un borrador para cuando haga falta una herramienta interna; entonces
> se revisa entero antes de aprobarlo.
>
> Qué puede hacer un negocio durante la prueba, cuando contrata y cuando no
> sigue, y qué pasa con las tarjetas y los datos de sus clientes.
> Alta: ver `06-alta-de-negocio.md`. Pases: ver `04-pases-de-wallet.md`.

## Principios
- La prueba empieza cuando el negocio empieza a usar Punteko, no cuando se da
  de alta.
- Antes de invalidar o borrar algo, se avisa al dueño.
- Volver dentro del plazo no le cuesta nada al cliente final: misma tarjeta,
  mismos sellos.
- Sin cobro automático: el admin marca a mano quién ha contratado.

## Estados del negocio
| Estado | Código | Cuándo | Hasta cuándo |
|--------|--------|--------|--------------|
| Preparación | `setup` | Desde el alta | El primer cliente, o 14 días |
| Prueba | `trial` | Desde el primer cliente | Contrata, o 14 días |
| Contratado | `subscribed` | El admin lo marca | El admin lo da de baja |
| Terminado | `ended` | Acaba la prueba sin contratar, o baja | Vuelve, o 30 días |

```
setup ──primer cliente──> trial ──contrata──> subscribed
  │                         │                     │
  14 días                   14 días               baja
  ↓                         └──────> ended <──────┘
borrado                                │
                        contrata: subscribed │ 30 días: borrado
```

## Reglas
- S1. La preparación dura 14 días desde el alta. Sin ningún cliente al
  terminar, se borra el negocio.
- S2. El primer `customer` empieza la prueba, que dura 14 días. Entre las dos,
  28 días como máximo.
- S3. Un `customer` con el mismo email que la `account` del dueño no empieza la
  prueba: es el dueño probando su tarjeta.
- S4. La prueba empieza una sola vez: borrar clientes no la reinicia.
- S5. El admin puede marcar como contratado un negocio en cualquier estado.
- S6. Si la prueba acaba sin contratar, o un negocio contratado se da de baja,
  el negocio pasa a `ended` y sus tarjetas se invalidan.
- S7. En `ended` no se registran clientes, no se sella, no se canjea y no se
  envían notificaciones. El dueño solo puede exportar sus datos.
- S8. Si contrata dentro de los 30 días, recupera sus clientes y sus tarjetas
  vuelven a funcionar con los sellos que tenían.
- S9. A los 30 días en `ended` se borran el negocio, la cuenta del dueño y los
  datos de sus clientes. No se puede deshacer.

Un día son 24 horas exactas. El estado se calcula con las fechas guardadas y
`now`, así que S7 se aplica al momento, aunque la tarea diaria aún no haya pasado.

| Alta | Primer cliente | Contrata | Resultado |
|------|----------------|----------|-----------|
| 1 ene | — | — | Se borra el 15 ene |
| 1 ene | 5 ene | — | Termina el 19 ene; se borra el 18 feb |
| 1 ene | 14 ene | 20 ene | Contratado desde el 20 ene |
| 1 ene | 5 ene | 30 ene | Tarjetas inválidas del 19 al 30 ene; vuelven con sus sellos |

## Qué ve cada uno en `ended`
### Dueño
Cualquier ruta de `/dashboard` muestra solo:
- "Tu prueba ha terminado" (o "Tu suscripción ha terminado", si había contratado).
- "Las tarjetas de tus clientes ya no funcionan. Si contratas antes del {fecha},
  vuelven con sus sellos. Después se borrará todo."
- Botón "Escríbenos por WhatsApp" y botón "Exportar mis clientes".

### Cliente final
- `/unete/{slug}`, en lugar del formulario: "La tarjeta de {business.name} no está
  disponible en este momento." Igual en la página del pase, sin los botones.
- `/unete/{slug}/privacidad` sigue visible mientras existan los datos.
- Su tarjeta sigue en el teléfono, marcada como no válida. Apple y Google no
  permiten borrarla: solo puede quitarla el cliente.

## Exportar clientes
- Un CSV con nombre, email, fecha de registro, fecha en que aceptó promociones
  (vacío si no aceptó) y sellos actuales.
- Solo incluye los clientes de su `business`, leídos con la sesión del dueño.
- Un valor que empiece por `=`, `+`, `-` o `@` se escapa, para que una hoja de
  cálculo no lo ejecute como fórmula.

## Avisos al dueño
Por email, con Resend, 3 días antes de cada final y una sola vez:

| Cuándo | Qué dice |
|--------|----------|
| Día 11 de `setup` | Aún no tiene clientes; en 3 días se borra el negocio |
| Día 11 de `trial` | En 3 días sus tarjetas dejan de funcionar si no contrata |
| Día 27 de `ended` | En 3 días se borran los datos; puede exportarlos |

## Tarea diaria
Una vez al día, en el servidor:
1. Envía los avisos pendientes.
2. Invalida las tarjetas de los negocios que han pasado a `ended`.
3. Borra los negocios de S1 y S9. Invalida antes las tarjetas que sigan activas.

- Si se ejecuta dos veces, no repite avisos ni borra de más.
- No borra un negocio cuyo aviso no se pudo enviar: lo registra en el log y lo
  vuelve a intentar al día siguiente.

## En la tarjeta
| | Invalidar | Reactivar |
|-|-----------|-----------|
| Apple | `voided: true` en `pass.json`, `pass.updated_at = now` y push | Sin `voided`, `updated_at` y push |
| Google | `PATCH` con `state: INACTIVE` | `PATCH` con `state: ACTIVE` |

- Los sellos no cambian, así que el cliente no recibe ninguna notificación.
- Los envíos van por tandas, igual que en `09-notificaciones.md`.

## Datos
Campos nuevos en `business`, todos `timestamptz` y null:

| Campo | Notas |
|-------|-------|
| `trial_started_at` | Registro del primer cliente (S2, S3) |
| `subscribed_at` | Cuándo contrató |
| `ended_at` | Cuándo se dio de baja un negocio contratado. Vuelve a null si contrata otra vez |
| `last_notice_at` | Último aviso enviado al dueño; evita repetirlo |
| `cards_voided_at` | Cuándo se invalidaron sus tarjetas; null si funcionan |

El alta es `created_at`. La migración marca como contratados los negocios que ya
existen, para que ninguno se borre al desplegar.

## Comandos del admin
- `pnpm admin:subscribe {slug}`: marca el negocio como contratado y reactiva sus
  tarjetas si estaban invalidadas.
- `pnpm admin:end-subscription {slug}`: da de baja un negocio contratado.

## Cambios en otras specs, al aprobar esta
- `00`: los estados en el glosario y la suscripción sin cobro en el alcance.
- `01`: los campos de `business`.
- `02`: la página cuando no está disponible y el plazo de 30 días en RGPD.
- `04`: `voided` y `state`.
- `05`: el panel en `ended`.
- `08`: quitar que la prueba se lleva a mano.
- Políticas de privacidad (`/legal` y `/unete/{slug}/privacidad`): los plazos.

## Fuera de alcance
- Cobros, facturas y contratar desde la web.
- Ampliar una prueba.
- Exportar los datos de un negocio en prueba o contratado.

## Código
| Regla | Archivos |
|---|---|
| S1–S9 | pendiente (spec aplazada) |
