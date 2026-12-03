import type { NextRequest } from "next/server";
import { listUpdatedPasses } from "@/domain/apple-updates";
import { isOurPassType } from "@/lib/wallet/apple-authorization";
import { findRegisteredPasses } from "@/lib/wallet/apple-registrations";

export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/api/wallet/apple/v1/devices/[deviceId]/registrations/[passTypeId]">,
) {
  const { deviceId, passTypeId } = await params;

  if (!isOurPassType(passTypeId)) {
    return new Response(null, { status: 404 });
  }

  const tag = request.nextUrl.searchParams.get("passesUpdatedSince");
  const updatedPasses = listUpdatedPasses(await findRegisteredPasses(deviceId), tag);

  return updatedPasses ? Response.json(updatedPasses) : new Response(null, { status: 204 });
}
