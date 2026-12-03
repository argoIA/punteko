import { PKPass } from "passkit-generator";
import { buildPassJson } from "@/domain/apple-wallet";
import { stampImageUrl, type WalletCard } from "@/domain/wallet-card";
import { requireBase64Env, requireEnv } from "@/lib/env";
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
  const logo = await downloadImage(card.logoUrl);
  const strip = await downloadStrip(card);

  return new PKPass(
    {
      "pass.json": Buffer.from(JSON.stringify(passJson)),
      ...atEveryScale("icon", logo),
      ...atEveryScale("logo", logo),
      ...strip,
    },
    {
      wwdr: requireBase64Env("APPLE_WWDR_CERT"),
      signerCert: requireBase64Env("APPLE_PASS_CERT"),
      signerKey: requireBase64Env("APPLE_PASS_KEY"),
    },
  ).getAsBuffer();
}

async function downloadStrip(card: WalletCard): Promise<Record<string, Buffer>> {
  const url = stampImageUrl(card);
  if (!url) {
    return {};
  }
  return atEveryScale("strip", await downloadImage(url));
}

function atEveryScale(name: string, image: Buffer): Record<string, Buffer> {
  return { [`${name}.png`]: image, [`${name}@2x.png`]: image, [`${name}@3x.png`]: image };
}

async function downloadImage(url: string): Promise<Buffer> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Image download failed with status ${response.status}`);
  }
  return Buffer.from(await response.arrayBuffer());
}
