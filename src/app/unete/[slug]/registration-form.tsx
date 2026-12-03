"use client";

import { useActionState } from "react";
import { Field } from "@/components/field";
import { Spinner } from "@/components/spinner";
import { register, type RegistrationFormState } from "./actions";

const initialState: RegistrationFormState = {
  values: {
    firstName: "",
    lastName: "",
    email: "",
  },
  errors: {},
  notice: null,
};

type RegistrationFormProps = {
  buttonColor: string;
};

export function RegistrationForm({ buttonColor }: RegistrationFormProps) {
  const [state, formAction, isPending] = useActionState(register, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <Field
        label="Nombre"
        name="firstName"
        type="text"
        autoComplete="given-name"
        required
        maxLength={50}
        defaultValue={state.values.firstName}
        error={state.errors.firstName}
      />
      <Field
        label="Apellido(s)"
        name="lastName"
        type="text"
        autoComplete="family-name"
        required
        maxLength={50}
        defaultValue={state.values.lastName}
        error={state.errors.lastName}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="tu@email.com"
        required
        defaultValue={state.values.email}
        error={state.errors.email}
      />

      {state.notice && (
        <p role="status" className="rounded-lg bg-neutral-100 px-4 py-3 text-sm text-neutral-700">
          {state.notice}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        style={{ backgroundColor: buttonColor }}
        className="flex h-10 items-center justify-center rounded-full px-6 text-sm font-semibold tracking-wider text-white uppercase"
      >
        {isPending ? (
          <>
            <Spinner />
            <span className="sr-only">Uniéndote…</span>
          </>
        ) : (
          "Unirme"
        )}
      </button>
    </form>
  );
}
