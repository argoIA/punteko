"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { BackIcon } from "@/components/icons/BackIcon";
import { Button } from "@/components/Button";
import { changeEmail, verifyCode } from "../../actions";
import { CodeInput } from "../CodeInput";
import { LockIcon, type LockState } from "../LockIcon";
import { ResendButton } from "../ResendButton";

const LOCK_SHAKE_MS = 400;
const LOCK_OPEN_MS = 300;

type CodeFormState = {
  error?: string;
};

type CodeFormProps = {
  email: string;
  sentAt: string;
  renderedAt: string;
};

function wait(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export function CodeForm({ email, sentAt, renderedAt }: CodeFormProps) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [lockState, setLockState] = useState<LockState | null>(null);
  const [isEditing, setEditing] = useState(false);
  const [state, formAction, isPending] = useActionState(
    async (_previousState: CodeFormState, formData: FormData): Promise<CodeFormState> => {
      setEditing(false);
      const error = await verifyCode(formData.getAll("code").join(""));
      if (error) {
        setLockState("error");
        await wait(LOCK_SHAKE_MS);
        setLockState(null);
        return { error };
      }
      setLockState("open");
      await wait(LOCK_OPEN_MS);
      router.replace("/dashboard");
      return {};
    },
    {},
  );

  function submitUnlessChecking() {
    if (!isPending && lockState === null) {
      form.current?.requestSubmit();
    }
  }

  useEffect(() => {
    form.current?.querySelector("input")?.focus();
  }, [state]);

  useEffect(() => () => setLockState(null), []);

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
      <CodeInput
        error={isEditing ? undefined : state.error}
        onEdit={() => setEditing(true)}
        onComplete={submitUnlessChecking}
      />
      <Button
        type="submit"
        isPending={isPending || lockState !== null}
        pendingLabel="Comprobando el código…"
        pendingIcon={<LockIcon state={lockState ?? "checking"} />}
      >
        Entrar
      </Button>
      <div className="mt-4 flex flex-col items-center gap-1">
        <ResendButton sentAt={sentAt} renderedAt={renderedAt} />
        <Button type="submit" variant="ghost" formAction={changeEmail} formNoValidate className="pl-2">
          <BackIcon className="size-4" />
          Cambiar correo electrónico
        </Button>
      </div>
    </form>
  );
}
