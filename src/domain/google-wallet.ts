import { rewardProgressText, stampImageUrl, stampsText, type WalletCard } from "./wallet-card";

export function buildLoyaltyClass(card: WalletCard, issuerId: string) {
  return {
    id: loyaltyClassId(card, issuerId),
    issuerName: card.businessName,
    programName: card.programName,
    programLogo: { sourceUri: { uri: card.logoUrl } },
    hexBackgroundColor: card.backgroundColor,
    reviewStatus: "UNDER_REVIEW",
    classTemplateInfo: {
      cardTemplateOverride: {
        cardRowTemplateInfos: [
          {
            twoItems: {
              startItem: cardItem("object.textModulesData['reward']"),
              endItem: cardItem("object.loyaltyPoints.balance"),
            },
          },
        ],
      },
    },
  };
}

export function buildLoyaltyObject(card: WalletCard, issuerId: string) {
  const heroImageUrl = stampImageUrl(card);

  return {
    id: `${issuerId}.${card.passId}`,
    classId: loyaltyClassId(card, issuerId),
    state: "ACTIVE",
    accountName: card.customerName,
    loyaltyPoints: { label: "Sellos", balance: { string: stampsText(card) } },
    barcode: { type: "QR_CODE", value: card.passId, alternateText: card.customerName },
    heroImage: heroImageUrl ? { sourceUri: { uri: heroImageUrl } } : undefined,
    textModulesData: [
      { id: "reward", header: rewardProgressText(card), body: card.rewardDescription },
      { id: "earn_rule", header: "Cómo conseguir sellos", body: card.earnRule },
    ],
  };
}

export function buildLoyaltyObjectUpdate(card: WalletCard, issuerId: string) {
  return { ...buildLoyaltyObject(card, issuerId), notifyPreference: "NOTIFY_ON_UPDATE" };
}

export type NewsMessage = {
  id: string;
  businessName: string;
  message: string;
};

export function buildNewsMessage({ id, businessName, message }: NewsMessage) {
  return { message: { id, header: businessName, body: message, messageType: "TEXT_AND_NOTIFY" } };
}

function cardItem(fieldPath: string) {
  return { firstValue: { fields: [{ fieldPath }] } };
}

function loyaltyClassId(card: WalletCard, issuerId: string): string {
  return `${issuerId}.${card.programId}`;
}
