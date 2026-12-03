"use server";

import { parseRegistration, type RegistrationErrors, type RegistrationInput } from "@/domain/registration";

export type RegistrationFormState = {
  values: RegistrationInput;
  errors: RegistrationErrors;
  notice: string | null;
};

export async function register(
  _previousState: RegistrationFormState,
  formData: FormData,
): Promise<RegistrationFormState> {
  const input: RegistrationInput = {
    firstName: textField(formData, "firstName"),
    lastName: textField(formData, "lastName"),
    email: textField(formData, "email"),
    acceptsPrivacyPolicy: formData.has("acceptsPrivacyPolicy"),
    acceptsMarketing: formData.has("acceptsMarketing"),
  };

  const result = parseRegistration(input);

  if (!result.ok) {
    return { values: result.values, errors: result.errors, notice: null };
  }

  return { values: input, errors: {}, notice: "Registro aún no disponible" };
}

function textField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}
