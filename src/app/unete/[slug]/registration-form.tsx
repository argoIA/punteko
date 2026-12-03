"use client";

import { useActionState, type ComponentProps } from "react";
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

const fieldClassName =
  "w-full rounded-lg border border-neutral-400 bg-white h-11 px-3 text-base text-neutral-900 placeholder:text-neutral-500 aria-invalid:border-red-600";

export function RegistrationForm() {
  const [state, formAction, isPending] = useActionState(register, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-5">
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
        className="flex h-11 items-center justify-center rounded-full bg-neutral-900 px-6 text-base font-semibold text-white"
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

function Spinner() {
  return (
    <svg className="size-6 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="4" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

type FieldProps = ComponentProps<"input"> & {
  label: string;
  name: string;
  error: string | undefined;
};

function Field({ label, name, error, required, ...inputProps }: FieldProps) {
  const errorId = `${name}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-semibold text-neutral-800">
        {label}
        {required && (
          <span className="ml-0.5 text-red-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        aria-invalid={error !== undefined}
        aria-describedby={error ? errorId : undefined}
        className={fieldClassName}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
