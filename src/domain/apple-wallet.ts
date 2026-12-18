import { newsText, rewardProgressText, rewardText, stampsText, type WalletCard } from "./wallet-card";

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
          changeMessage: changeMessage(card),
        },
      ],
      secondaryFields: [
        { key: "reward", label: rewardProgressText(card), value: card.rewardDescription },
      ],
      backFields: [
        ...newsFields(card),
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

function newsFields(card: WalletCard) {
  return card.acceptsPromotions
    ? [{ key: "news", label: "Novedades", value: newsText(card), changeMessage: "%@" }]
    : [];
}

function changeMessage({ stampCount, stampsRequired }: WalletCard): string {
  if (stampCount === 0) {
    return "Premio canjeado. Tu tarjeta empieza de nuevo (%@).";
  }
  return `Has sumado un sello (%@). ${missingStampsMessage(stampsRequired - stampCount)}`;
}

function missingStampsMessage(missingStamps: number): string {
  if (missingStamps <= 0) {
    return "¡Ya tienes tu premio!";
  }
  return `${missingStamps === 1 ? "Te falta" : "Te faltan"} ${missingStamps} para tu premio.`;
}

function toRgb(hexColor: string): string {
  const channels = [1, 3, 5].map((start) => parseInt(hexColor.slice(start, start + 2), 16));
  return `rgb(${channels.join(", ")})`;
}
