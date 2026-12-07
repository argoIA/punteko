import { sanitizeAppleLogs } from "@/domain/apple-logs";

export async function POST(request: Request) {
  const messages = sanitizeAppleLogs(await request.json().catch(() => null));

  if (messages.length > 0) {
    console.log("Apple Wallet:", messages);
  }

  return new Response(null, { status: 200 });
}
