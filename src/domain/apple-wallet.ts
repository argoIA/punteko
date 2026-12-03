import { rewardProgressText, rewardText, stampsText, type WalletCard } from "./wallet-card";

export type AppleWalletSettings = {
  passTypeIdentifier: string;
  teamIdentifier: string;
  authenticationToken: string;
  appUrl: string;
};

export function buildPassJson(card: WalletCard, settings: AppleWalletSettings) {
  const { appUrl, ...identifiers } = settings;

  return {
    formatVersion: 1,
    ...identifiers,
    webServiceURL: `${appUrl}/api/wallet/apple`,
    serialNumber: card.passId,
    organizationName: card.businessName,
    description: `Tarjeta de sellos de ${card.businessName}`,
    backgroundColor: toRgb(card.backgroundColor),
    foregroundColor: toRgb(card.foregroundColor),
    labelColor: toRgb(card.foregroundColor),
    storeCard: {
      headerFields: [
        {
          key: "stamps",
          label: "Sellos",
          value: stampsText(card),
          changeMessage: "Ahora tienes %@ sellos",
        },
      ],
      secondaryFields: [
        { key: "reward", label: rewardProgressText(card), value: card.rewardDescription },
      ],
      backFields: [
        { key: "earnRule", label: "Cómo conseguir sellos", value: card.earnRule },
        { key: "rewardRule", label: "Premio", value: rewardText(card) },
        {
          key: "privacy",
          label: "Privacidad",
          value: `${appUrl}/unete/${card.businessSlug}/privacidad`,
        },
      ],
    },
    barcodes: [
      {
        format: "PKBarcodeFormatQR",
        message: card.passId,
        messageEncoding: "iso-8859-1",
        altText: card.customerName,
      },
    ],
  };
}

function toRgb(hexColor: string): string {
  const channels = [1, 3, 5].map((start) => parseInt(hexColor.slice(start, start + 2), 16));
  return `rgb(${channels.join(", ")})`;
}
