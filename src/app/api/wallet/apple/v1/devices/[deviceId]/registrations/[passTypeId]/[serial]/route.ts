import { canRegisterDevice, isValidDevice } from "@/domain/apple-device";
import { authorizeAppleDevice } from "@/lib/wallet/apple-authorization";
import { findRegisteredDevices, registerDevice, unregisterDevice } from "@/lib/wallet/apple-registrations";

const HTTP_BAD_REQUEST = 400;

type Context =
  RouteContext<"/api/wallet/apple/v1/devices/[deviceId]/registrations/[passTypeId]/[serial]">;

export async function POST(request: Request, { params }: Context) {
  const { deviceId, ...passParams } = await params;
  const card = await authorizeAppleDevice(request, passParams);

  if (card instanceof Response) {
    return card;
  }

  const pushToken = await readPushToken(request);
  if (!isValidDevice(deviceId, pushToken)) {
    return new Response(null, { status: HTTP_BAD_REQUEST });
  }

  const registeredDevices = await findRegisteredDevices([card.passId]);
  if (!canRegisterDevice(registeredDevices.map((device) => device.deviceId), deviceId)) {
    return new Response(null, { status: HTTP_BAD_REQUEST });
  }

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

async function readPushToken(request: Request): Promise<unknown> {
  const body = await request.json().catch(() => null);
  return body?.pushToken;
}
