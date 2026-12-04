import { useActionState } from "react";
import { EmailIcon } from "@/components/email-icon";
import { Field } from "@/components/field";
import { sendCode } from "./actions";
import { SubmitButton } from "./submit-button";

type EmailFormProps = {
  onCodeSent: (email: string) => void;
};

export function EmailForm({ onCodeSent }: EmailFormProps) {
  const [, formAction, isPending] = useActionState(async (_previousState: null, formData: FormData) => {
    onCodeSent(await sendCode(formData));
    return null;
  }, null);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="tu@email.com"
        required
        error={undefined}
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
