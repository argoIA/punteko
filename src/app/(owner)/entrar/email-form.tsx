import { useActionState } from "react";
import { EmailIcon } from "@/components/email-icon";
import { Field } from "@/components/field";
import { sendCode, type SendCodeResult } from "./actions";
import { SubmitButton } from "./submit-button";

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
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-balance">Te damos la bienvenida a Punteko</h1>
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
      <SubmitButton
        label="Enviarme el código por email"
        icon={<EmailIcon className="size-5" />}
        pendingLabel="Enviando el código…"
        isPending={isPending}
      />
    </form>
  );
}
