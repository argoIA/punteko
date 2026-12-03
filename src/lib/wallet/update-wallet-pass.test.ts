import { beforeEach, expect, it, vi } from "vitest";
import { pushAppleUpdate } from "./apple-push";
import { updateGooglePass } from "./google-update";
import { updateWalletPass } from "./update-wallet-pass";

vi.mock("./apple-push", () => ({ pushAppleUpdate: vi.fn() }));
vi.mock("./google-update", () => ({ updateGooglePass: vi.fn() }));

const failure = new Error("Service unavailable");

beforeEach(() => {
  vi.resetAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

it("W5: updates the pass in Apple and Google", async () => {
  await updateWalletPass("pass-1");

  expect(pushAppleUpdate).toHaveBeenCalledWith("pass-1");
  expect(updateGooglePass).toHaveBeenCalledWith("pass-1");
  expect(console.error).not.toHaveBeenCalled();
});

it("W5: a failure in Apple is logged and does not stop the Google update", async () => {
  vi.mocked(pushAppleUpdate).mockRejectedValue(failure);

  await updateWalletPass("pass-1");

  expect(updateGooglePass).toHaveBeenCalledWith("pass-1");
  expect(console.error).toHaveBeenCalledWith("Wallet update failed:", failure);
});

it("W5: a failure in Google is logged and does not stop the Apple push", async () => {
  vi.mocked(updateGooglePass).mockRejectedValue(failure);

  await updateWalletPass("pass-1");

  expect(pushAppleUpdate).toHaveBeenCalledWith("pass-1");
  expect(console.error).toHaveBeenCalledWith("Wallet update failed:", failure);
});
