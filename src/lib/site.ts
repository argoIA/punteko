import { requireEnv } from "./env";

export const SITE_DESCRIPTION =
  "Tarjetas de sellos en Apple Wallet y Google Wallet para fidelizar a tus clientes y vender más.";

export const CONTACT_EMAIL = "contacto@punteko.com";

export const CONTACT_WHATSAPP_URL = "https://wa.me/34678353913";

export function siteUrl(): string {
  return requireEnv("APP_URL");
}

export function isProduction(): boolean {
  return process.env.VERCEL_ENV === "production";
}
