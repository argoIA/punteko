import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { BackIcon } from "@/components/back-icon";
import { Button } from "@/components/button";
import { verifyCode } from "./actions";
import { CodeInput } from "./code-input";
import { LockIcon, type LockState } from "./lock-icon";
import { ResendButton } from "./resend-button";

const LOCK_SHAKE_MS = 400;
const LOCK_OPEN_MS = 300;

type CodeFormState = {
  error?: string;
};

type CodeFormProps = {
  email: string;
  onChangeEmail: () => void;
};

function wait(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export function CodeForm({ email, onChangeEmail }: CodeFormProps) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [lockState, setLockState] = useState<LockState | null>(null);
  const [state, formAction, isPending] = useActionState(
    async (_previousState: CodeFormState, formData: FormData): Promise<CodeFormState> => {
      const error = await verifyCode(email, formData.getAll("code").join(""));
      if (error) {
        setLockState("error");
        await wait(LOCK_SHAKE_MS);
        setLockState(null);
        return { error };
      }
      setLockState("open");
      await wait(LOCK_OPEN_MS);
      router.replace("/panel/escanear");
      return {};
    },
    {},
  );

  useEffect(() => {
    form.current?.querySelector("input")?.focus();
  }, [state]);

  return (
    <form ref={form} action={formAction} className="flex flex-col gap-4">
      <h1 className="mb-2 text-base text-neutral-600 text-balance wrap-anywhere">
        Ingresa el código enviado a <strong className="font-semibold text-neutral-900">{email}</strong>
      </h1>
      <CodeInput error={state.error} />
      <Button
        type="submit"
        isPending={isPending || lockState !== null}
        pendingLabel="Comprobando el código…"
        pendingIcon={<LockIcon state={lockState ?? "checking"} />}
      >
        Entrar
      </Button>
      <div className="flex flex-col items-center text-sm text-neutral-600">
        <ResendButton email={email} />
        <button
          type="button"
          onClick={onChangeEmail}
          className="flex items-center gap-1 py-3 font-medium text-neutral-900 underline"
        >
          <BackIcon className="size-4" />
          Cambiar correo electrónico
        </button>
      </div>
    </form>
  );
}
