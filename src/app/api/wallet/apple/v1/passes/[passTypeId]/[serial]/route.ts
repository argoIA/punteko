import { isUnchangedSince } from "@/domain/apple-updates";
import { authorizeAppleDevice } from "@/lib/wallet/apple-authorization";
import { applePkpassResponse } from "@/lib/wallet/apple-pkpass";

export async function GET(
  request: Request,
  { params }: RouteContext<"/api/wallet/apple/v1/passes/[passTypeId]/[serial]">,
) {
  const card = await authorizeAppleDevice(request, await params);

  if (card instanceof Response) {
    return card;
  }

  if (isUnchangedSince(card.updatedAt, request.headers.get("If-Modified-Since"))) {
    return new Response(null, { status: 304 });
  }

  return applePkpassResponse(card);
}
