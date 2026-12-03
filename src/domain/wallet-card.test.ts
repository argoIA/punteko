import { describe, expect, it } from "vitest";
import { rewardProgressText, rewardText, stampImageUrl, stampsText } from "./wallet-card";
import { walletCard } from "./wallet-card.fixture";

describe("wallet card texts", () => {
  it("W1: shows the current stamps out of the required ones", () => {
    expect(stampsText(walletCard)).toBe("3 / 10");
  });

  it("W1: shows how many stamps the reward takes", () => {
    expect(rewardText(walletCard)).toBe("10 sellos = Un café gratis");
  });

  it("W1: shows how many stamps are left for the reward", () => {
    expect(rewardProgressText(walletCard)).toBe("Te faltan 7 sellos para");
  });

  it("W1: uses the singular when only one stamp is left", () => {
    expect(rewardProgressText({ ...walletCard, stampCount: 9 })).toBe("Te falta 1 sello para");
  });

  it("W1: says the reward is earned when the pass is full", () => {
    expect(rewardProgressText({ ...walletCard, stampCount: 10 })).toBe("Ya es tuyo");
  });
});

describe("stampImageUrl", () => {
  it("W1: points to the image with the current stamps", () => {
    expect(stampImageUrl(walletCard)).toBe("https://example.com/stamps/stamps-3.png");
  });

  it("W1: is null when the program has no stamp images", () => {
    expect(stampImageUrl({ ...walletCard, stampImagesUrl: null })).toBeNull();
  });
});
