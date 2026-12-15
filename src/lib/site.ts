import { requireEnv } from "./env";

export const SITE_DESCRIPTION =
  "Tarjetas de sellos en Apple Wallet y Google Wallet para fidelizar a tus clientes y vender más.";

export function siteUrl(): string {
  return requireEnv("APP_URL");
}

export function isProduction(): boolean {
  return process.env.VERCEL_ENV === "production";
}
