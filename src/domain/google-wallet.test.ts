import { describe, expect, it } from "vitest";
import { buildLoyaltyClass, buildLoyaltyObject, buildLoyaltyObjectUpdate, buildNewsMessage } from "./google-wallet";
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
      classTemplateInfo: expect.any(Object),
    });
  });

  it("W4: shows the reward and the stamps on the front of the card", () => {
    const { classTemplateInfo } = buildLoyaltyClass(walletCard, ISSUER_ID);

    expect(classTemplateInfo.cardTemplateOverride.cardRowTemplateInfos).toEqual([
      {
        twoItems: {
          startItem: {
            firstValue: { fields: [{ fieldPath: "object.textModulesData['reward']" }] },
          },
          endItem: { firstValue: { fields: [{ fieldPath: "object.loyaltyPoints.balance" }] } },
        },
      },
    ]);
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

  it("W4: has a QR with the pass id and the customer name below", () => {
    expect(loyaltyObject.barcode).toEqual({
      type: "QR_CODE",
      value: "pass-1",
      alternateText: "Lucía Pérez García",
    });
  });

  it("W4: shows the reward as the goal and explains how to earn stamps", () => {
    expect(loyaltyObject.textModulesData).toEqual([
      { id: "reward", header: "Te faltan 7 sellos para", body: "Un café gratis" },
      { id: "earn_rule", header: "Cómo conseguir sellos", body: "1 sello por cada café" },
    ]);
  });

  it("W4: shows the drawn stamps as the hero image", () => {
    expect(loyaltyObject.heroImage).toEqual({
      sourceUri: { uri: "https://example.com/stamps/stamps-3.png" },
    });
  });

  it("W4: has no hero image when the program has no stamp images", () => {
    const card = { ...walletCard, stampImagesUrl: null };

    expect(buildLoyaltyObject(card, ISSUER_ID).heroImage).toBeUndefined();
  });
});

describe("buildLoyaltyObjectUpdate", () => {
  it("W4: asks Google to notify the customer when the stamps change", () => {
    expect(buildLoyaltyObjectUpdate(walletCard, ISSUER_ID)).toEqual({
      ...buildLoyaltyObject(walletCard, ISSUER_ID),
      notifyPreference: "NOTIFY_ON_UPDATE",
    });
  });
});

describe("buildNewsMessage", () => {
  it("09: shows the message on the card and notifies the customer", () => {
    expect(buildNewsMessage({ id: "notification-1", businessName: "Casa Lisa", message: "Nuevo tiramisú" })).toEqual({
      message: {
        id: "notification-1",
        header: "Casa Lisa",
        body: "Nuevo tiramisú",
        messageType: "TEXT_AND_NOTIFY",
      },
    });
  });
});
