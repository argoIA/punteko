const MAX_DEVICES_PER_PASS = 5;
const DEVICE_ID_FORMAT = /^[0-9a-z]{1,64}$/i;
const PUSH_TOKEN_FORMAT = /^[0-9a-f]{64,200}$/i;

export function isValidDevice(deviceId: string, pushToken: unknown): pushToken is string {
  return DEVICE_ID_FORMAT.test(deviceId) && typeof pushToken === "string" && PUSH_TOKEN_FORMAT.test(pushToken);
}

export function canRegisterDevice(registeredDeviceIds: string[], deviceId: string): boolean {
  return registeredDeviceIds.includes(deviceId) || registeredDeviceIds.length < MAX_DEVICES_PER_PASS;
}
