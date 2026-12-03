import { describe, expect, it } from "vitest";
import { buildLoyaltyClass, buildLoyaltyObject } from "./google-wallet";
import { walletCard } from "./wallet-card.fixture";

const ISSUER_ID = "3388000000000000000";

describe("buildLoyaltyClass", () => {
  it("W4: builds the class from the program", () => {
    expect(buildLoyaltyClass(walletCard, ISSUER_ID)).toEqual({
      id: "3388000000000000000.program-1",
      issuerName: "Café Ejemplo",
      programName: "Tarjeta de café",
      programLogo: { sourceUri: { uri: "https://example.com/logo.png" } },
      hexBackgroundColor: "#3b2f2f",
      reviewStatus: "UNDER_REVIEW",
    });
  });
});

describe("buildLoyaltyObject", () => {
  const loyaltyObject = buildLoyaltyObject(walletCard, ISSUER_ID);

  it("W4: identifies the object by the pass and links it to the program class", () => {
    expect(loyaltyObject.id).toBe("3388000000000000000.pass-1");
    expect(loyaltyObject.classId).toBe(buildLoyaltyClass(walletCard, ISSUER_ID).id);
  });

  it("W4: is active and belongs to the customer", () => {
    expect(loyaltyObject.state).toBe("ACTIVE");
    expect(loyaltyObject.accountName).toBe("Lucía Pérez García");
  });

  it("W4: shows the stamps as loyalty points", () => {
    expect(loyaltyObject.loyaltyPoints).toEqual({ label: "Sellos", balance: { string: "3 / 10" } });
  });

  it("W4: has a QR with the pass id", () => {
    expect(loyaltyObject.barcode).toEqual({ type: "QR_CODE", value: "pass-1" });
  });

  it("W4: explains the reward and how to earn stamps", () => {
    expect(loyaltyObject.textModulesData).toEqual([
      { id: "reward", header: "Premio", body: "10 sellos = Un café gratis" },
      { id: "earn_rule", header: "Cómo conseguir sellos", body: "1 sello por cada café" },
    ]);
  });
});
