import { PKPass } from "passkit-generator";
import { buildPassJson } from "@/domain/apple-wallet";
import type { WalletCard } from "@/domain/wallet-card";
import { requireEnv } from "@/lib/env";
import { appleAuthToken } from "./apple-auth-token";

export async function applePkpassResponse(card: WalletCard): Promise<Response> {
  const pkpass = await signPkpass(card);

  return new Response(new Uint8Array(pkpass), {
    headers: {
      "Content-Type": "application/vnd.apple.pkpass",
      "Last-Modified": card.updatedAt.toUTCString(),
    },
  });
}

async function signPkpass(card: WalletCard): Promise<Buffer> {
  const passJson = buildPassJson(card, {
    passTypeIdentifier: requireEnv("APPLE_PASS_TYPE_ID"),
    teamIdentifier: requireEnv("APPLE_TEAM_ID"),
    authenticationToken: appleAuthToken(card.passId),
    appUrl: requireEnv("APP_URL"),
  });
  const logo = await downloadLogo(card.logoUrl);

  return new PKPass(
    { "pass.json": Buffer.from(JSON.stringify(passJson)), "icon.png": logo, "logo.png": logo },
    {
      wwdr: decodeBase64Env("APPLE_WWDR_CERT"),
      signerCert: decodeBase64Env("APPLE_PASS_CERT"),
      signerKey: decodeBase64Env("APPLE_PASS_KEY"),
    },
  ).getAsBuffer();
}

async function downloadLogo(logoUrl: string): Promise<Buffer> {
  const response = await fetch(logoUrl);
  if (!response.ok) {
    throw new Error(`Logo download failed with status ${response.status}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

function decodeBase64Env(name: string): Buffer {
  return Buffer.from(requireEnv(name), "base64");
}
