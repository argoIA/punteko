import { PriceCard } from "../PriceCard";
import { SectionHeading } from "../../SectionHeading";

export function Pricing() {
  return (
    <section className="flex flex-col gap-7 pt-20 lg:flex-row lg:items-center lg:justify-between lg:pt-35">
      <SectionHeading title="Un precio, sin sorpresas">
        <span className="hidden lg:inline">
          Solo para los 10 primeros negocios: tu precio de fundador se queda contigo para siempre.
        </span>
      </SectionHeading>
      <PriceCard />
    </section>
  );
}
