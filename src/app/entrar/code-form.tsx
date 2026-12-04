import { useActionState } from "react";
import { Field } from "@/components/field";
import { verifyCode } from "./actions";
import { SubmitButton } from "./submit-button";

type CodeFormProps = {
  email: string;
  onRestart: () => void;
};

export function CodeForm({ email, onRestart }: CodeFormProps) {
  const [error, formAction, isPending] = useActionState(verifyCode.bind(null, email), undefined);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <p role="status" className="text-base text-neutral-800">
        Si tu email tiene una cuenta, te hemos enviado un código para entrar
      </p>
      <Field
        label="Código"
        name="code"
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        autoFocus
        required
        error={error}
      />
      <SubmitButton label="Entrar" pendingLabel="Entrando…" isPending={isPending} />
      <button type="button" onClick={onRestart} className="h-11 text-sm font-medium underline">
        Pedir otro código
      </button>
    </form>
  );
}
