import { describe, expect, it } from "vitest";
import { buildPassJson } from "./apple-wallet";
import { walletCard } from "./wallet-card.fixture";

const settings = {
  passTypeIdentifier: "pass.com.example",
  teamIdentifier: "TEAM123456",
  authenticationToken: "secret-token",
  appUrl: "https://example.com",
};
const passJson = buildPassJson(walletCard, settings);

function changeMessageWith(stampCount: number): string | undefined {
  const { storeCard } = buildPassJson({ ...walletCard, stampCount }, settings);
  return storeCard.headerFields[0]?.changeMessage;
}

describe("buildPassJson", () => {
  it("W2: identifies the pass, the business and the program", () => {
    expect(passJson).toMatchObject({
      formatVersion: 1,
      passTypeIdentifier: "pass.com.example",
      teamIdentifier: "TEAM123456",
      serialNumber: "pass-1",
      organizationName: "Café Ejemplo",
      description: "Tarjeta de sellos de Café Ejemplo",
    });
  });

  it("W2: uses the program colors in rgb format", () => {
    expect(passJson).toMatchObject({
      backgroundColor: "rgb(59, 47, 47)",
      foregroundColor: "rgb(255, 255, 255)",
      labelColor: "rgb(255, 255, 255)",
    });
  });

  it("W2: shows the stamps and notifies when they change", () => {
    expect(passJson.storeCard.headerFields).toEqual([
      {
        key: "stamps",
        label: "Sellos",
        value: "3 / 10",
        changeMessage: "Has sumado un sello (%@). Te faltan 7 para tu premio.",
      },
    ]);
  });

  it("W2: notifies in singular when only one stamp is left", () => {
    expect(changeMessageWith(9)).toBe("Has sumado un sello (%@). Te falta 1 para tu premio.");
  });

  it("W2: notifies that the reward is earned when the pass is full", () => {
    expect(changeMessageWith(10)).toBe("Has sumado un sello (%@). ¡Ya tienes tu premio!");
  });

  it("W2: notifies the redemption when the pass is back to zero", () => {
    expect(changeMessageWith(0)).toBe("Premio canjeado. Tu tarjeta empieza de nuevo (%@).");
  });

  it("W2: shows the reward as the goal", () => {
    expect(passJson.storeCard.secondaryFields).toEqual([
      { key: "reward", label: "Te faltan 7 sellos para", value: "Un café gratis" },
    ]);
  });

  it("W2: explains the rules and links the privacy policy on the back", () => {
    expect(passJson.storeCard.backFields).toEqual([
      { key: "earnRule", label: "Cómo conseguir sellos", value: "1 sello por cada café" },
      { key: "rewardRule", label: "Premio", value: "10 sellos = Un café gratis" },
      {
        key: "privacy",
        label: "Privacidad",
        value: "https://example.com/unete/cafe-ejemplo/privacidad",
      },
    ]);
  });

  it("N3: shows the latest news first on the back when the customer accepts promotions", () => {
    const latestNews = { message: "Nuevo tiramisú de pistacho", sentOn: "2026-12-18" };
    const { storeCard } = buildPassJson({ ...walletCard, acceptsPromotions: true, latestNews }, settings);

    expect(storeCard.backFields[0]).toEqual({
      key: "news",
      label: "Novedades",
      value: "Nuevo tiramisú de pistacho (18 dic)",
      changeMessage: "%@",
    });
  });

  it("N3: shows that there is no news yet so that the first one is notified", () => {
    const { storeCard } = buildPassJson({ ...walletCard, acceptsPromotions: true }, settings);

    expect(storeCard.backFields[0]).toMatchObject({ key: "news", value: "Aún no hay novedades" });
  });

  it("N3: hides the news when the customer does not accept promotions", () => {
    const latestNews = { message: "Nuevo tiramisú de pistacho", sentOn: "2026-12-18" };
    const { storeCard } = buildPassJson({ ...walletCard, latestNews }, settings);

    expect(storeCard.backFields.map(({ key }) => key)).not.toContain("news");
  });

  it("W2: has a QR with the pass id and the customer name below", () => {
    expect(passJson.barcodes).toEqual([
      {
        format: "PKBarcodeFormatQR",
        message: "pass-1",
        messageEncoding: "iso-8859-1",
        altText: "Lucía Pérez García",
      },
    ]);
  });

  it("W2: tells the device where to ask for updates", () => {
    expect(passJson.webServiceURL).toBe("https://example.com/api/wallet/apple");
    expect(passJson.authenticationToken).toBe("secret-token");
  });
});
