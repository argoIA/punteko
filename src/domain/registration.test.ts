import { describe, expect, it } from "vitest";
import { parseRegistration, type RegistrationInput } from "./registration";

const validInput: RegistrationInput = {
  firstName: "Lucía",
  lastName: "Pérez García",
  email: "lucia@example.com",
  acceptsPrivacyPolicy: true,
  acceptsMarketing: false,
};

function parse(overrides: Partial<RegistrationInput>) {
  return parseRegistration({ ...validInput, ...overrides });
}

function registrationOf(overrides: Partial<RegistrationInput>) {
  const result = parse(overrides);
  if (!result.ok) {
    throw new Error(`Expected a valid registration, got ${JSON.stringify(result.errors)}`);
  }
  return result.registration;
}

function errorsOf(overrides: Partial<RegistrationInput>) {
  const result = parse(overrides);
  if (result.ok) {
    throw new Error("Expected an invalid registration");
  }
  return result.errors;
}

describe("parseRegistration", () => {
  it("accepts a valid registration", () => {
    expect(registrationOf({})).toEqual({
      name: "Lucía Pérez García",
      email: "lucia@example.com",
      acceptsMarketing: false,
    });
  });

  it("Nombre y apellido(s): joins them into the full name with one space", () => {
    expect(registrationOf({ firstName: "Lucía", lastName: "Pérez García" }).name).toBe(
      "Lucía Pérez García",
    );
  });

  it("Nombre y apellido(s): trims and collapses extra spaces", () => {
    expect(registrationOf({ firstName: "  Ana   María ", lastName: " Pérez   García " }).name).toBe(
      "Ana María Pérez García",
    );
  });

  it("Nombre: is required", () => {
    expect(errorsOf({ firstName: "   " }).firstName).toBe("Escribe tu nombre");
  });

  it("Apellido(s): is required", () => {
    expect(errorsOf({ lastName: "" }).lastName).toBe("Escribe tu apellido o apellidos");
  });

  it("Nombre y apellido(s): accept 50 characters each", () => {
    expect(registrationOf({ firstName: "a".repeat(50), lastName: "b".repeat(50) }).name).toHaveLength(101);
  });

  it("Nombre y apellido(s): reject more than 50 characters each", () => {
    expect(errorsOf({ firstName: "a".repeat(51) }).firstName).toBe(
      "El nombre no puede tener más de 50 caracteres",
    );
    expect(errorsOf({ lastName: "b".repeat(51) }).lastName).toBe(
      "Los apellidos no pueden tener más de 50 caracteres",
    );
  });

  it("Email: removes spaces and lowercases it", () => {
    expect(registrationOf({ email: " Lucia@Example.COM " }).email).toBe("lucia@example.com");
  });

  it("Email: is required", () => {
    expect(errorsOf({ email: "" }).email).toBe("Escribe tu email");
  });

  it("Email: rejects an invalid format", () => {
    expect(errorsOf({ email: "lucia@example" }).email).toBe("Este email no es válido");
  });

  it("Consentimiento RGPD: is required", () => {
    expect(errorsOf({ acceptsPrivacyPolicy: false }).acceptsPrivacyPolicy).toBe(
      "Acepta la política de privacidad para unirte",
    );
  });

  it("Promociones: is optional and kept when accepted", () => {
    expect(registrationOf({ acceptsMarketing: false }).acceptsMarketing).toBe(false);
    expect(registrationOf({ acceptsMarketing: true }).acceptsMarketing).toBe(true);
  });

  it("returns an error for every invalid field and the values as typed", () => {
    const input = {
      firstName: "",
      lastName: "",
      email: "nope",
      acceptsPrivacyPolicy: false,
      acceptsMarketing: true,
    };

    const result = parseRegistration(input);

    expect(result).toEqual({
      ok: false,
      values: input,
      errors: {
        firstName: "Escribe tu nombre",
        lastName: "Escribe tu apellido o apellidos",
        email: "Este email no es válido",
        acceptsPrivacyPolicy: "Acepta la política de privacidad para unirte",
      },
    });
  });
});
