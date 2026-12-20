import type { Metadata } from "next";
import { LogoLink } from "@/components/LogoLink";
import { Benefits } from "./ui/sections/Benefits";
import { BrandedCard } from "./ui/sections/BrandedCard";
import { ComingSoon } from "./ui/sections/ComingSoon";
import { Contact } from "./ui/sections/Contact";
import { Hero } from "./ui/sections/Hero";
import { HowItWorks } from "./ui/sections/HowItWorks";
import { Pricing } from "./ui/sections/Pricing";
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
