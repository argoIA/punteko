import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

type BusinessInput = {
  ownerEmail: string;
  business: {
    name: string;
    slug: string;
    buttonColor?: string;
    legalName: string;
    legalAddress: string;
  };
  program: {
    name: string;
    stampsRequired: number;
    earnRule: string;
    logoUrl: string;
    stampImagesUrl?: string;
    backgroundColor: string;
    foregroundColor: string;
  };
  reward: { description: string };
};

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    exitWithError(`Missing environment variable ${name}`);
  }
  return value;
}

function exitWithError(message: string): never {
  console.error(message);
  process.exit(1);
}

const inputPath = process.argv[2];
if (!inputPath) {
  exitWithError("Usage: pnpm admin:create-business path/to/business.json");
}

const input = JSON.parse(readFileSync(inputPath, "utf8")) as BusinessInput;
const appUrl = requireEnv("APP_URL");
const supabase = createClient(
  requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
  requireEnv("SUPABASE_SECRET_KEY"),
  { auth: { persistSession: false, autoRefreshToken: false } },
);

async function insertRow(table: string, row: Record<string, unknown>): Promise<string> {
  const { data, error } = await supabase.from(table).insert(row).select("id").single();
  if (error) {
    throw new Error(`${table}: ${error.message}`);
  }
  return data.id;
}

const ownerEmail = input.ownerEmail.trim().toLowerCase();
const { data: userData, error: userError } = await supabase.auth.admin.createUser({
  email: ownerEmail,
  email_confirm: true,
});
if (userError) {
  exitWithError(`auth.users: ${userError.message}`);
}
const accountId = userData.user.id;

try {
  await insertRow("account", { id: accountId, email: ownerEmail });
  const businessId = await insertRow("business", {
    account_id: accountId,
    name: input.business.name,
    slug: input.business.slug,
    button_color: input.business.buttonColor,
    legal_name: input.business.legalName,
    legal_address: input.business.legalAddress,
  });
  const programId = await insertRow("program", {
    business_id: businessId,
    name: input.program.name,
    stamps_required: input.program.stampsRequired,
    earn_rule: input.program.earnRule,
    logo_url: input.program.logoUrl,
    stamp_images_url: input.program.stampImagesUrl,
    background_color: input.program.backgroundColor,
    foreground_color: input.program.foregroundColor,
    is_default: true,
  });
  const rewardId = await insertRow("reward", {
    program_id: programId,
    description: input.reward.description,
  });

  console.log({ accountId, businessId, programId, rewardId });
  console.log(`${appUrl}/unete/${input.business.slug}`);
} catch (error) {
  await supabase.auth.admin.deleteUser(accountId);
  exitWithError(error instanceof Error ? error.message : String(error));
}
