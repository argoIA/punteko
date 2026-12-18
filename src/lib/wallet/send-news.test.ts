import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { pushAppleUpdates } from "./apple-push";
import { requestAccessToken } from "./google-api";
import { sendGoogleNews } from "./google-news";
import { sendNews } from "./send-news";

vi.mock("./apple-push", () => ({ pushAppleUpdates: vi.fn() }));
vi.mock("./google-api", () => ({ requestAccessToken: vi.fn() }));
vi.mock("./google-news", () => ({ sendGoogleNews: vi.fn() }));

const news = { id: "notification-1", businessName: "Casa Lisa", message: "Nuevo tiramisú" };
const failure = new Error("Service unavailable");

beforeEach(() => {
  vi.resetAllMocks();
  vi.useFakeTimers();
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.mocked(pushAppleUpdates).mockResolvedValue([]);
  vi.mocked(requestAccessToken).mockResolvedValue("token");
  vi.mocked(sendGoogleNews).mockResolvedValue("accepted");
});

afterEach(() => {
  vi.useRealTimers();
});

async function deliveriesTo(passIds: string[]) {
  const deliveries = sendNews(news, passIds);
  await vi.runAllTimersAsync();
  return deliveries;
}

it("09: sends the news in batches with a single Google token", async () => {
  const passIds = Array.from({ length: 45 }, (_, index) => `pass-${index}`);

  await expect(deliveriesTo(passIds)).resolves.toHaveLength(45);
  expect(vi.mocked(pushAppleUpdates).mock.calls.map(([batch]) => batch.length)).toEqual([20, 20, 5]);
  expect(sendGoogleNews).toHaveBeenCalledTimes(45);
  expect(requestAccessToken).toHaveBeenCalledTimes(1);
});

it("09: a rejected pass is logged and does not stop the others", async () => {
  vi.mocked(sendGoogleNews).mockRejectedValueOnce(failure);

  await expect(deliveriesTo(["pass-1", "pass-2"])).resolves.toEqual(["rejected", "accepted"]);
  expect(console.error).toHaveBeenCalledWith("News delivery failed:", failure);
});

it("09: a failure in Google does not stop Apple", async () => {
  vi.mocked(requestAccessToken).mockRejectedValue(failure);
  vi.mocked(pushAppleUpdates).mockResolvedValue(["accepted"]);

  await expect(deliveriesTo(["pass-1"])).resolves.toEqual(["accepted", "rejected"]);
  expect(sendGoogleNews).not.toHaveBeenCalled();
});

it("09: a failure in Apple does not stop Google", async () => {
  vi.mocked(pushAppleUpdates).mockRejectedValue(failure);

  await expect(deliveriesTo(["pass-1"])).resolves.toEqual(["rejected", "accepted"]);
});
