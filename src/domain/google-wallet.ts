import { rewardText, stampsText, type WalletCard } from "./wallet-card";

export function buildLoyaltyClass(card: WalletCard, issuerId: string) {
  return {
    id: loyaltyClassId(card, issuerId),
    issuerName: card.businessName,
    programName: card.programName,
    programLogo: { sourceUri: { uri: card.logoUrl } },
    hexBackgroundColor: card.backgroundColor,
    reviewStatus: "UNDER_REVIEW",
  };
}

export function buildLoyaltyObject(card: WalletCard, issuerId: string) {
  return {
    id: `${issuerId}.${card.passId}`,
    classId: loyaltyClassId(card, issuerId),
    state: "ACTIVE",
    accountName: card.customerName,
    loyaltyPoints: { label: "Sellos", balance: { string: stampsText(card) } },
    barcode: { type: "QR_CODE", value: card.passId },
    textModulesData: [
      { id: "reward", header: "Premio", body: rewardText(card) },
      { id: "earn_rule", header: "Cómo conseguir sellos", body: card.earnRule },
    ],
  };
}

function loyaltyClassId(card: WalletCard, issuerId: string): string {
  return `${issuerId}.${card.programId}`;
}
