import type { Metadata } from "next";
import { LogoLink } from "@/components/logo-link";
import { Benefits } from "./benefits";
import { BrandedCard } from "./branded-card";
import { ComingSoon } from "./coming-soon";
import { Contact } from "./contact";
import { Hero } from "./hero";
import { HowItWorks } from "./how-it-works";
import { Pricing } from "./pricing";
import { SITE_DESCRIPTION } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "Punteko para negocios",
  description: SITE_DESCRIPTION,
};

export default function BusinessPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-[1160px] px-5 pt-[max(env(safe-area-inset-top),1.25rem)] lg:pt-8">
        <header className="flex flex-col items-start gap-1">
          <LogoLink href="/negocios" />
          <p className="text-xs text-text-muted lg:text-base">Para negocios</p>
        </header>
        <main>
          <Hero />
          <BrandedCard />
          <HowItWorks />
          <Benefits />
          <ComingSoon />
          <Pricing />
          <Contact />
        </main>
      </div>
      <Analytics />
    </>
  );
}
