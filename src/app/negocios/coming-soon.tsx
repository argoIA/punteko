import { Badge } from "@/components/badge";
import { CustomersPreview } from "./customers-preview";

const FEATURES = [
  { title: "Frecuencia:", detail: "cada cuánto viene cada cliente y quién lleva tiempo sin volver." },
  { title: "Tus mejores clientes:", detail: "qué peso tiene cada uno en tu negocio." },
  { title: "Campañas a quien importa:", detail: "promociones para grupos concretos, como quien no viene desde hace un mes." },
  { title: "Premia la fidelidad:", detail: "recompensas recurrentes para tus clientes más fieles." },
  { title: "Más cerca de tu cliente:", detail: "mensajes de tu marca directos a su teléfono." },
];

export function ComingSoon() {
  return (
    <section className="-mx-2 pt-20 lg:mx-0 lg:pt-35">
      <div className="flex flex-col gap-7 rounded-[48px_8px_8px_8px] bg-primary px-5 py-8 lg:flex-row lg:items-center lg:justify-between lg:rounded-[64px_12px_12px_12px] lg:p-16">
        <div className="flex flex-col gap-7 lg:w-[460px]">
          <div className="flex flex-col gap-4">
            <Badge variant="on-primary">Próximamente</Badge>
            <h2 className="font-display text-[32px] leading-9 font-semibold tracking-[-0.03em] text-on-primary lg:text-5xl lg:leading-[52px] lg:tracking-[-0.04em]">
              Lo que viene: conoce a tus clientes
            </h2>
          </div>
          <ul className="flex flex-col gap-4">
            {FEATURES.map((feature) => (
              <li key={feature.title} className="text-base text-pretty text-on-primary/80">
                <strong className="font-semibold text-on-primary">{feature.title}</strong> {feature.detail}
              </li>
            ))}
          </ul>
        </div>
        <CustomersPreview />
      </div>
    </section>
  );
}
