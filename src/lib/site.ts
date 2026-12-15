import { requireEnv } from "./env";

export const SITE_DESCRIPTION =
  "Tarjetas de sellos en Apple Wallet y Google Wallet para fidelizar a tus clientes y vender más.";

const PRODUCTION_URL = "https://www.punteko.com";

export function siteUrl(): string {
  return requireEnv("APP_URL");
}

export function isProduction(): boolean {
  return siteUrl() === PRODUCTION_URL;
}
