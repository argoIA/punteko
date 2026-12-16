import { SectionHeading } from "./section-heading";
import { StepCard, type Step } from "./step-card";

const PHONE = { width: 128, height: 266, className: "top-10 right-4 lg:right-10" };

const STEPS: Step[] = [
  {
    number: 1,
    text: "Tu cliente escanea el QR de tu mostrador.",
    background: "bg-step-1",
    image: {
      src: "/negocios/paso-1-expositor.webp",
      alt: "Expositor de Casa Lisa con el QR para unirse",
      width: 139,
      height: 196,
      className: "top-11 right-4 rounded-md shadow-[0_2px_4px_rgb(0_0_0/10%),0_12px_28px_rgb(0_0_0/16%)] lg:right-10",
    },
  },
  {
    number: 2,
    text: "Deja su nombre y su email en tu página.",
    background: "bg-step-2",
    image: { src: "/negocios/paso-2-registro.webp", alt: "Formulario de registro de Casa Lisa", ...PHONE },
  },
  {
    number: 3,
    text: "Guarda la tarjeta en su teléfono. Sin apps.",
    background: "bg-step-3",
    image: { src: "/negocios/paso-3-wallet.webp", alt: "Botones para añadir la tarjeta a Apple Wallet y Google Wallet", ...PHONE },
  },
  {
    number: 4,
    text: "Tú sellas y, al completarla, canjea su premio.",
    background: "bg-step-4",
    image: { src: "/negocios/paso-4-sellar.webp", alt: "La cámara del negocio escaneando la tarjeta y el aviso de sello añadido", ...PHONE },
  },
];

export function HowItWorks() {
  return (
    <section className="flex flex-col gap-8 pt-20 lg:flex-row lg:justify-between lg:pt-35">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <SectionHeading title="Cómo funciona">Cuatro pasos, sin apps y sin aparatos.</SectionHeading>
      </div>
      <ol
        className="flex flex-col gap-8 lg:w-[560px]"
        style={{ timelineScope: STEPS.map((step) => `--step-${step.number}`).join(", ") }}
      >
        {STEPS.map((step, index) => (
          <StepCard key={step.number} step={step} isLast={index === STEPS.length - 1} />
        ))}
      </ol>
    </section>
  );
}
