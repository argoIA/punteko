"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/Button";
import { Field } from "@/components/form/Field";
import { requestCode, type RequestCodeResult } from "../../actions";

export function EmailForm() {
  const [isEditing, setEditing] = useState(false);
  const [state, formAction, isPending] = useActionState(
    (_previousState: RequestCodeResult, formData: FormData) => {
      setEditing(false);
      return requestCode(String(formData.get("email")));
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
        error={isEditing ? undefined : state.error}
        onChange={() => setEditing(true)}
      />
      <Button type="submit" isPending={isPending} pendingLabel="Enviando el código…">
        Enviar código
      </Button>
    </form>
  );
}
