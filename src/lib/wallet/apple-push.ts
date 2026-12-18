import { once } from "node:events";
import { connect, type ClientHttp2Session } from "node:http2";
import { text } from "node:stream/consumers";
import type { Delivery } from "@/domain/delivery";
import { requireBase64Env, requireEnv } from "@/lib/env";
import { findRegisteredDevices, unregisterDevice, type RegisteredDevice } from "./apple-registrations";

const APNS_URL = "https://api.push.apple.com";
const APNS_TIMEOUT_MS = 10_000;
const HTTP_OK = 200;
const HTTP_GONE = 410;

export async function pushAppleUpdate(passId: string): Promise<void> {
  await pushAppleUpdates([passId]);
}

export async function pushAppleUpdates(passIds: string[]): Promise<Delivery[]> {
  const devices = await findRegisteredDevices(passIds);
  if (devices.length === 0) {
    return [];
  }

  const session = connectToApns();
  try {
    return await Promise.all(devices.map((device) => pushToDevice(session, device)));
  } finally {
    session.close();
  }
}

async function pushToDevice(
  session: ClientHttp2Session,
  { deviceId, passId, pushToken }: RegisteredDevice,
): Promise<Delivery> {
  try {
    const { status, body } = await sendEmptyPush(session, pushToken);

    if (status === HTTP_OK) {
      return "accepted";
    }
    if (status === HTTP_GONE) {
      await unregisterDevice({ deviceId, passId });
      return "skipped";
    }
    console.error(`Apple push failed with status ${status}:`, body);
  } catch (error) {
    console.error("Apple push failed:", error);
  }
  return "rejected";
}

function connectToApns(): ClientHttp2Session {
  const session = connect(APNS_URL, {
    cert: requireBase64Env("APPLE_PASS_CERT"),
    key: requireBase64Env("APPLE_PASS_KEY"),
  });
  session.on("error", (error) => console.error("Apple push connection failed:", error));
  session.setTimeout(APNS_TIMEOUT_MS, () => session.destroy(new Error("Apple push timed out")));
  return session;
}

async function sendEmptyPush(session: ClientHttp2Session, pushToken: string) {
  const request = session.request({
    ":method": "POST",
    ":path": `/3/device/${pushToken}`,
    "apns-topic": requireEnv("APPLE_PASS_TYPE_ID"),
  });
  request.end("{}");

  const [headers] = await once(request, "response");
  return { status: headers[":status"], body: await text(request) };
}
