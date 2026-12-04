import { normalizeEmail } from "./email";

export type RegistrationInput = {
  firstName: string;
  lastName: string;
  email: string;
  acceptsPrivacyPolicy: boolean;
  acceptsMarketing: boolean;
};

export type Registration = {
  name: string;
  email: string;
  acceptsMarketing: boolean;
};

export type RegistrationErrors = Partial<Record<keyof RegistrationInput, string>>;

export type RegistrationResult =
  | { ok: true; registration: Registration }
  | { ok: false; values: RegistrationInput; errors: RegistrationErrors };

const NAME_PART_MAX_LENGTH = 50;
const EMAIL_FORMAT = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function parseRegistration(input: RegistrationInput): RegistrationResult {
  const firstName = withoutExtraSpaces(input.firstName);
  const lastName = withoutExtraSpaces(input.lastName);
  const registration: Registration = {
    name: `${firstName} ${lastName}`,
    email: normalizeEmail(input.email),
    acceptsMarketing: input.acceptsMarketing,
  };

  const errors: RegistrationErrors = {
    firstName: firstNameError(firstName),
    lastName: lastNameError(lastName),
    email: emailError(registration.email),
    acceptsPrivacyPolicy: privacyPolicyError(input.acceptsPrivacyPolicy),
  };

  const fieldErrors = Object.fromEntries(
    Object.entries(errors).filter(([, error]) => error !== undefined),
  );

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, values: input, errors: fieldErrors };
  }

  return { ok: true, registration };
}

function withoutExtraSpaces(text: string): string {
  return text.trim().replace(/\s+/g, " ");
}

function firstNameError(firstName: string): string | undefined {
  if (firstName === "") {
    return "Escribe tu nombre";
  }
  if (firstName.length > NAME_PART_MAX_LENGTH) {
    return `El nombre no puede tener más de ${NAME_PART_MAX_LENGTH} caracteres`;
  }
  return undefined;
}

function lastNameError(lastName: string): string | undefined {
  if (lastName === "") {
    return "Escribe tu apellido o apellidos";
  }
  if (lastName.length > NAME_PART_MAX_LENGTH) {
    return `Los apellidos no pueden tener más de ${NAME_PART_MAX_LENGTH} caracteres`;
  }
  return undefined;
}

function emailError(email: string): string | undefined {
  if (email === "") {
    return "Escribe tu email";
  }
  if (!EMAIL_FORMAT.test(email)) {
    return "Este email no es válido";
  }
  return undefined;
}

function privacyPolicyError(acceptsPrivacyPolicy: boolean): string | undefined {
  return acceptsPrivacyPolicy ? undefined : "Acepta la política de privacidad para unirte";
}
