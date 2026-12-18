import { unstable_rethrow } from "next/navigation";
import { useState, useTransition, type Ref } from "react";
import { Button } from "@/components/button";
import { Dialog, focusOnOpen } from "@/components/dialog";
import { InlineNotice } from "@/components/inline-notice";
import { recipientsText } from "@/domain/notification";
import { sendNotification } from "./actions";

type SendDialogProps = {
  ref: Ref<HTMLDialogElement>;
  message: string;
  recipientCount: number;
};

export function SendDialog({ ref, message, recipientCount }: SendDialogProps) {
  const [isPending, startTransition] = useTransition();
  const [hasFailed, setHasFailed] = useState(false);
  const recipients = recipientsText(recipientCount);

  const send = () =>
    startTransition(async () => {
      try {
        await sendNotification(message);
      } catch (error) {
        unstable_rethrow(error);
      }
      setHasFailed(true);
    });

  return (
    <Dialog ref={ref} titleId="send-title" isLocked={isPending} onClose={() => setHasFailed(false)}>
      <div className="flex flex-col gap-5">
        <h1 id="send-title" className="text-lg leading-6 font-semibold tracking-tight text-balance">
          ¿Enviar la notificación a {recipients}?
        </h1>
        <p className="rounded-control bg-surface px-3.5 py-3 text-base font-medium wrap-anywhere">{message}</p>
        <p className="text-sm text-text-muted">
          La recibirán los clientes que aceptaron promociones. No podrás deshacerlo ni enviar otra hasta mañana.
        </p>
        {hasFailed && !isPending && (
          <InlineNotice variant="danger" title="No se pudo enviar la notificación">
            Vuelve a intentarlo. No se enviará dos veces.
          </InlineNotice>
        )}
        <div className="flex flex-col gap-2">
          <Button type="button" isPending={isPending} pendingLabel="Enviando la notificación" onClick={send}>
            {hasFailed ? "Reintentar" : `Enviar a ${recipients}`}
          </Button>
          <Button
            type="button"
            variant="secondary"
            ref={focusOnOpen}
            disabled={isPending}
            onClick={(event) => event.currentTarget.closest("dialog")?.close()}
          >
            Seguir editando
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
