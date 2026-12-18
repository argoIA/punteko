import { datedMessage, type News } from "./news";

export type WalletCard = {
  passId: string;
  programId: string;
  businessName: string;
  businessSlug: string;
  programName: string;
  logoUrl: string;
  stampImagesUrl: string | null;
  backgroundColor: string;
  foregroundColor: string;
  stampCount: number;
  stampsRequired: number;
  rewardDescription: string;
  earnRule: string;
  customerName: string;
  acceptsPromotions: boolean;
  latestNews: News | null;
  updatedAt: Date;
};

export function stampsText({ stampCount, stampsRequired }: WalletCard): string {
  return `${stampCount} / ${stampsRequired}`;
}

export function rewardProgressText({ stampCount, stampsRequired }: WalletCard): string {
  const missingStamps = stampsRequired - stampCount;
  if (missingStamps <= 0) {
    return "Ya es tuyo";
  }
  return missingStamps === 1 ? "Te falta 1 sello para" : `Te faltan ${missingStamps} sellos para`;
}

export function rewardText({ stampsRequired, rewardDescription }: WalletCard): string {
  return `${stampsRequired} sellos = ${rewardDescription}`;
}

export function newsText({ latestNews }: WalletCard): string {
  return latestNews ? datedMessage(latestNews) : "Aún no hay novedades";
}

export function stampImageUrl({ stampImagesUrl, stampCount }: WalletCard): string | null {
  return stampImagesUrl && `${stampImagesUrl}/stamps-${stampCount}.png`;
}
