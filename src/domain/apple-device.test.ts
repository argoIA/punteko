import { describe, expect, it } from "vitest";
import { canRegisterDevice, isValidDevice } from "./apple-device";

const deviceId = "a1b2c3d4e5f60718293a4b5c6d7e8f90";
const pushToken = "0123456789abcdef".repeat(4);

describe("isValidDevice", () => {
  it("W3: accepts an alphanumeric device id and a hexadecimal push token", () => {
    expect(isValidDevice(deviceId, pushToken)).toBe(true);
  });

  it("W3: accepts an uppercase hexadecimal push token", () => {
    expect(isValidDevice(deviceId, pushToken.toUpperCase())).toBe(true);
  });

  it("W3: accepts a push token of up to 200 characters", () => {
    expect(isValidDevice(deviceId, "a".repeat(200))).toBe(true);
  });

  it("W3: rejects a push token shorter than 64 characters", () => {
    expect(isValidDevice(deviceId, "a".repeat(63))).toBe(false);
  });

  it("W3: rejects a push token longer than 200 characters", () => {
    expect(isValidDevice(deviceId, "a".repeat(201))).toBe(false);
  });

  it("W3: rejects a push token with non hexadecimal characters", () => {
    expect(isValidDevice(deviceId, `${pushToken.slice(1)}?`)).toBe(false);
  });

  it("W3: rejects a push token that is not text", () => {
    expect(isValidDevice(deviceId, 42)).toBe(false);
  });

  it("W3: rejects a missing push token", () => {
    expect(isValidDevice(deviceId, undefined)).toBe(false);
  });

  it("W3: rejects an empty device id", () => {
    expect(isValidDevice("", pushToken)).toBe(false);
  });

  it("W3: rejects a device id longer than 64 characters", () => {
    expect(isValidDevice("a".repeat(65), pushToken)).toBe(false);
  });

  it("W3: rejects a device id with non alphanumeric characters", () => {
    expect(isValidDevice("device-1", pushToken)).toBe(false);
  });
});

describe("canRegisterDevice", () => {
  const fourDevices = ["d1", "d2", "d3", "d4"];
  const fiveDevices = [...fourDevices, "d5"];

  it("W3: registers a new device while the pass has fewer than 5", () => {
    expect(canRegisterDevice(fourDevices, "new")).toBe(true);
  });

  it("W3: rejects a sixth device", () => {
    expect(canRegisterDevice(fiveDevices, "new")).toBe(false);
  });

  it("W3: lets an already registered device update its push token when the pass is full", () => {
    expect(canRegisterDevice(fiveDevices, "d3")).toBe(true);
  });
});
