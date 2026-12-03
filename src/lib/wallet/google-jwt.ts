import { sign } from "node:crypto";
import { requireEnv } from "@/lib/env";

export function signGoogleJwt(claims: object): string {
  const privateKey = requireEnv("GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY").replaceAll("\\n", "\n");
  const unsignedJwt = `${encodeSegment({ alg: "RS256", typ: "JWT" })}.${encodeSegment(claims)}`;
  const signature = sign("RSA-SHA256", Buffer.from(unsignedJwt), privateKey);

  return `${unsignedJwt}.${signature.toString("base64url")}`;
}

function encodeSegment(segment: object): string {
  return Buffer.from(JSON.stringify(segment)).toString("base64url");
}
