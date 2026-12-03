import { describe, expect, it } from "vitest";
import { rewardText, stampsText } from "./wallet-card";
import { walletCard } from "./wallet-card.fixture";

describe("wallet card texts", () => {
  it("W1: shows the current stamps out of the required ones", () => {
    expect(stampsText(walletCard)).toBe("3 / 10");
  });

  it("W1: shows how many stamps the reward takes", () => {
    expect(rewardText(walletCard)).toBe("10 sellos = Un café gratis");
  });
});
