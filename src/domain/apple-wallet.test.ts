import { describe, expect, it } from "vitest";
import { buildPassJson } from "./apple-wallet";
import { walletCard } from "./wallet-card.fixture";

const passJson = buildPassJson(walletCard, {
  passTypeIdentifier: "pass.com.example",
  teamIdentifier: "TEAM123456",
  authenticationToken: "secret-token",
  appUrl: "https://example.com",
});

describe("buildPassJson", () => {
  it("W2: identifies the pass, the business and the program", () => {
    expect(passJson).toMatchObject({
      formatVersion: 1,
      passTypeIdentifier: "pass.com.example",
      teamIdentifier: "TEAM123456",
      serialNumber: "pass-1",
      organizationName: "Café Ejemplo",
      description: "Tarjeta de sellos de Café Ejemplo",
      logoText: "Tarjeta de café",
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
      { key: "stamps", label: "Sellos", value: "3 / 10", changeMessage: "Ahora tienes %@ sellos" },
    ]);
  });

  it("W2: shows the reward and the customer", () => {
    expect(passJson.storeCard.primaryFields).toEqual([
      { key: "reward", label: "Premio", value: "Un café gratis" },
    ]);
    expect(passJson.storeCard.secondaryFields).toEqual([
      { key: "customer", label: "Cliente", value: "Lucía Pérez García" },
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

  it("W2: has a QR with the pass id", () => {
    expect(passJson.barcodes).toEqual([
      { format: "PKBarcodeFormatQR", message: "pass-1", messageEncoding: "iso-8859-1" },
    ]);
  });

  it("W2: tells the device where to ask for updates", () => {
    expect(passJson.webServiceURL).toBe("https://example.com/api/wallet/apple");
    expect(passJson.authenticationToken).toBe("secret-token");
  });
});
