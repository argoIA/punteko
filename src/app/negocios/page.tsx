import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { Benefits } from "./benefits";
import { BrandedCard } from "./branded-card";
import { ComingSoon } from "./coming-soon";
import { Contact } from "./contact";
import { Hero } from "./hero";
import { HowItWorks } from "./how-it-works";
import { Pricing } from "./pricing";

export const metadata: Metadata = {
  title: "Punteko para negocios",
  robots: { index: false, follow: false },
};

export default function BusinessPage() {
  return (
    <div className="mx-auto w-full max-w-[1160px] px-5 pt-[max(env(safe-area-inset-top),1.25rem)] lg:pt-8">
      <header className="flex items-center justify-between">
        <Logo />
        <p className="text-sm text-text-muted lg:text-base">Para negocios</p>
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
  );
}
