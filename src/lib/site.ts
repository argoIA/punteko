import { requireEnv } from "./env";

export const SITE_DESCRIPTION =
  "Tarjetas de sellos en Apple Wallet y Google Wallet para fidelizar a tus clientes y vender más.";

export const CONTACT_EMAIL = "contacto@punteko.com";

const CONTACT_WHATSAPP_MESSAGE =
  "Hola, me interesa Punteko para mi negocio. ¿Me puedes dar más información?";

export const CONTACT_WHATSAPP_URL = `https://wa.me/34678353913?text=${encodeURIComponent(CONTACT_WHATSAPP_MESSAGE)}`;

export function siteUrl(): string {
  return requireEnv("APP_URL");
}

export function isProduction(): boolean {
  return process.env.VERCEL_ENV === "production";
}
