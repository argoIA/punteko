"use client";

import { useActionState } from "react";
import { CheckboxField } from "@/components/checkbox-field";
import { Field } from "@/components/field";
import { Spinner } from "@/components/spinner";
import { register, type RegistrationFormState } from "./actions";

const initialState: RegistrationFormState = {
  values: {
    firstName: "",
    lastName: "",
    email: "",
    acceptsPrivacyPolicy: false,
    acceptsMarketing: false,
  },
  errors: {},
  notice: null,
};

type RegistrationFormProps = {
  slug: string;
  businessName: string;
  buttonColor: string;
};

export function RegistrationForm({ slug, businessName, buttonColor }: RegistrationFormProps) {
  const [state, formAction, isPending] = useActionState(
    register.bind(null, slug),
    initialState,
  );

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
      <div className="my-4 flex flex-col gap-1">
        <CheckboxField
          name="acceptsPrivacyPolicy"
          required
          checkedColor={buttonColor}
          defaultChecked={state.values.acceptsPrivacyPolicy}
          error={state.errors.acceptsPrivacyPolicy}
        >
          He leído y acepto la{" "}
          <a href={`/unete/${slug}/privacidad`} target="_blank" className="underline">
            política de privacidad
          </a>
        </CheckboxField>
        <CheckboxField
          name="acceptsMarketing"
          checkedColor={buttonColor}
          defaultChecked={state.values.acceptsMarketing}
        >
          Quiero recibir promociones de {businessName}
        </CheckboxField>
      </div>

      {state.notice && (
        <p
          role="alert"
          className="rounded-md border border-red-300/60 bg-linear-to-b from-red-500/5 to-red-500/15 px-4 py-3 text-sm font-medium text-balance text-red-900 shadow-sm inset-shadow-sm inset-shadow-white"
        >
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
