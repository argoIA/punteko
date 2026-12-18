import type { WalletCard } from "./wallet-card";

export const walletCard: WalletCard = {
  passId: "pass-1",
  programId: "program-1",
  businessName: "Café Ejemplo",
  businessSlug: "cafe-ejemplo",
  programName: "Tarjeta de café",
  logoUrl: "https://example.com/logo.png",
  stampImagesUrl: "https://example.com/stamps",
  backgroundColor: "#3b2f2f",
  foregroundColor: "#ffffff",
  stampCount: 3,
  stampsRequired: 10,
  rewardDescription: "Un café gratis",
  earnRule: "1 sello por cada café",
  customerName: "Lucía Pérez García",
  acceptsPromotions: false,
  latestNews: null,
  updatedAt: new Date("2026-12-01T10:00:00Z"),
};
