import { authorizeAppleDevice } from "@/lib/wallet/apple-authorization";
import { registerDevice, unregisterDevice } from "@/lib/wallet/apple-registrations";

type Context =
  RouteContext<"/api/wallet/apple/v1/devices/[deviceId]/registrations/[passTypeId]/[serial]">;

export async function POST(request: Request, { params }: Context) {
  const { deviceId, ...passParams } = await params;
  const card = await authorizeAppleDevice(request, passParams);

  if (card instanceof Response) {
    return card;
  }

  const { pushToken } = await request.json();
  const { isNew } = await registerDevice({ deviceId, passId: card.passId }, pushToken);

  return new Response(null, { status: isNew ? 201 : 200 });
}

export async function DELETE(request: Request, { params }: Context) {
  const { deviceId, ...passParams } = await params;
  const card = await authorizeAppleDevice(request, passParams);

  if (card instanceof Response) {
    return card;
  }

  await unregisterDevice({ deviceId, passId: card.passId });

  return new Response(null, { status: 200 });
}
