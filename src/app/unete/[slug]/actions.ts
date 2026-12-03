"use server";

import { notFound, redirect } from "next/navigation";
import { parseRegistration, type RegistrationErrors, type RegistrationInput } from "@/domain/registration";
import { createAdminClient } from "@/lib/supabase/admin";

const UNIQUE_VIOLATION = "23505";

export type RegistrationFormState = {
  values: RegistrationInput;
  errors: RegistrationErrors;
  notice: string | null;
};

export async function register(
  slug: string,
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

  const { name, email, acceptsMarketing } = result.registration;
  const { data: passId, error } = await createAdminClient().rpc("register_customer", {
    business_slug: slug,
    customer_name: name,
    customer_email: email,
    accepts_marketing: acceptsMarketing,
  });

  if (error?.code === UNIQUE_VIOLATION) {
    return { values: input, errors: {}, notice: "No hemos podido completar el registro con este email. Pregunta en el local." };
  }

  if (error) {
    throw error;
  }

  if (!passId) {
    notFound();
  }

  redirect(`/unete/${slug}/pase/${passId}`);
}

function textField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}
