export type WalletCard = {
  passId: string;
  programId: string;
  businessName: string;
  businessSlug: string;
  programName: string;
  logoUrl: string;
  backgroundColor: string;
  foregroundColor: string;
  stampCount: number;
  stampsRequired: number;
  rewardDescription: string;
  earnRule: string;
  customerName: string;
  updatedAt: Date;
};

export function stampsText({ stampCount, stampsRequired }: WalletCard): string {
  return `${stampCount} / ${stampsRequired}`;
}

export function rewardText({ stampsRequired, rewardDescription }: WalletCard): string {
  return `${stampsRequired} sellos = ${rewardDescription}`;
}
