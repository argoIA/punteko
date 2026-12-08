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
const CODE_STEP_TITLE = "Ingresa el código | Punteko";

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

  useEffect(() => {
    const previousTitle = document.title;
    document.title = CODE_STEP_TITLE;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <form ref={form} action={formAction} className="flex flex-col gap-4">
      <div className="mb-4 flex flex-col gap-2">
        <h1 className="font-display text-[32px] leading-9 font-semibold tracking-display text-balance text-text">
          Ingresa el código
        </h1>
        <p className="text-base text-text-muted wrap-anywhere">
          Lo enviamos a <strong className="font-semibold text-text">{email}</strong>
        </p>
      </div>
      <CodeInput error={state.error} />
      <Button
        type="submit"
        isPending={isPending || lockState !== null}
        pendingLabel="Comprobando el código…"
        pendingIcon={<LockIcon state={lockState ?? "checking"} />}
      >
        Entrar
      </Button>
      <div className="mt-4 flex flex-col items-center gap-1">
        <ResendButton email={email} />
        <Button type="button" variant="ghost" onClick={onChangeEmail} className="pl-2">
          <BackIcon className="size-4" />
          Cambiar correo electrónico
        </Button>
      </div>
    </form>
  );
}
