import { useActionState } from "react";
import { Button } from "@/components/button";
import { Field } from "@/components/field";
import { sendCode, type SendCodeResult } from "./actions";

type EmailFormProps = {
  onCodeSent: (email: string) => void;
};

export function EmailForm({ onCodeSent }: EmailFormProps) {
  const [state, formAction, isPending] = useActionState(
    async (_previousState: SendCodeResult, formData: FormData) => {
      const result = await sendCode(String(formData.get("email")));
      if (!result.error) {
        onCodeSent(result.email);
      }
      return result;
    },
    { email: "" },
  );

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="mb-4 flex flex-col gap-2">
        <h1 className="font-display text-[32px] leading-9 font-semibold tracking-display text-balance text-text">
          Entra en tu panel
        </h1>
        <p className="text-base text-text-muted">Te enviaremos un código a tu email.</p>
      </div>
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="tu@email.com"
        required
        defaultValue={state.email}
        error={state.error}
      />
      <Button type="submit" isPending={isPending} pendingLabel="Enviando el código…">
        Enviar código
      </Button>
    </form>
  );
}
