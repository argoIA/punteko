import { useActionState, useEffect, useRef } from "react";
import { sendCode, verifyCode } from "./actions";
import { CodeInput } from "./code-input";
import { SubmitButton } from "./submit-button";

type CodeFormState = {
  error?: string;
  notice?: string;
};

type CodeFormProps = {
  email: string;
  onChangeEmail: () => void;
};

export function CodeForm({ email, onChangeEmail }: CodeFormProps) {
  const form = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(
    async (_previousState: CodeFormState, formData: FormData): Promise<CodeFormState> => {
      if (formData.has("resend")) {
        const { error } = await sendCode(email);
        return { notice: error ?? "Te hemos enviado otro código" };
      }
      return { error: await verifyCode(email, formData.getAll("code").join("")) };
    },
    {},
  );

  useEffect(() => {
    form.current?.querySelector("input")?.focus();
  }, [state]);

  return (
    <form ref={form} action={formAction} className="flex flex-col gap-4">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-balance wrap-anywhere">
        Ingresa el código enviado a {email}
      </h1>
      <CodeInput error={state.error} />
      <SubmitButton label="Entrar" pendingLabel="Un momento…" isPending={isPending} />
      <div className="flex flex-col items-center text-sm text-neutral-600">
        <p>
          ¿No recibiste un código?{" "}
          <button
            type="submit"
            name="resend"
            value="true"
            formNoValidate
            disabled={isPending}
            className="py-3 font-medium text-neutral-900 underline"
          >
            Reenviar ahora
          </button>
        </p>
        <p role="status">{state.notice}</p>
        <button type="button" onClick={onChangeEmail} className="py-3 font-medium text-neutral-900 underline">
          Cambiar correo electrónico
        </button>
      </div>
    </form>
  );
}
