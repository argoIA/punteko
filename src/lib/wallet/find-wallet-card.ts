import type { News } from "@/domain/news";
import type { WalletCard } from "@/domain/wallet-card";
import { createAdminClient } from "@/lib/supabase/admin";

const INVALID_UUID = "22P02";

type PassRow = {
  id: string;
  stamp_count: number;
  updated_at: string;
  customer: { name: string; marketing_consent_at: string | null };
  program: {
    id: string;
    name: string;
    stamps_required: number;
    earn_rule: string;
    logo_url: string;
    stamp_images_url: string | null;
    background_color: string;
    foreground_color: string;
    business: { name: string; slug: string; notification: News[] };
    reward: [{ description: string }];
  };
};

export async function findWalletCard(passId: string): Promise<WalletCard | null> {
  const { data, error } = await createAdminClient()
    .from("pass")
    .select(
      `id, stamp_count, updated_at, customer(name, marketing_consent_at),
      program(id, name, stamps_required, earn_rule, logo_url, stamp_images_url, background_color, foreground_color, business(name, slug, notification(message, sentOn:sent_on)), reward(description))`,
    )
    .eq("id", passId)
    .order("created_at", { referencedTable: "program.reward" })
    .limit(1, { referencedTable: "program.reward" })
    .order("sent_on", { referencedTable: "program.business.notification", ascending: false })
    .limit(1, { referencedTable: "program.business.notification" })
    .maybeSingle<PassRow>();

  if (error && error.code !== INVALID_UUID) {
    throw error;
  }

  return data && toWalletCard(data);
}

function toWalletCard({ id, stamp_count, updated_at, customer, program }: PassRow): WalletCard {
  return {
    passId: id,
    programId: program.id,
    businessName: program.business.name,
    businessSlug: program.business.slug,
    programName: program.name,
    logoUrl: program.logo_url,
    stampImagesUrl: program.stamp_images_url,
    backgroundColor: program.background_color,
    foregroundColor: program.foreground_color,
    stampCount: stamp_count,
    stampsRequired: program.stamps_required,
    rewardDescription: program.reward[0].description,
    earnRule: program.earn_rule,
    customerName: customer.name,
    acceptsPromotions: customer.marketing_consent_at !== null,
    latestNews: program.business.notification[0] ?? null,
    updatedAt: new Date(updated_at),
  };
}
