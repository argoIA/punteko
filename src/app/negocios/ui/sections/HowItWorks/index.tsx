import { CounterDisplay } from "../../mockups/CounterDisplay";
import { PassScreen } from "../../mockups/PassScreen";
import { PhoneFrame } from "../../mockups/PhoneFrame";
import { RegistrationScreen } from "../../mockups/RegistrationScreen";
import { ScanScreen } from "../../mockups/ScanScreen";
import { SectionHeading } from "../../SectionHeading";
import { StepCard, type Step } from "../StepCard";

const PHONE_POSITION = "top-10 right-4 lg:right-10";

const STEPS: Step[] = [
  {
    number: 1,
    text: "Tu cliente escanea el QR de tu mostrador.",
    background: "bg-step-1",
    illustration: <CounterDisplay width={139} />,
    illustrationPosition: "top-11 right-4 lg:right-10",
  },
  {
    number: 2,
    text: "Deja su nombre y su email en tu página.",
    background: "bg-step-2",
    illustration: (
      <PhoneFrame size="small" label="Formulario de registro de Casa Lisa">
        <RegistrationScreen />
      </PhoneFrame>
    ),
    illustrationPosition: PHONE_POSITION,
  },
  {
    number: 3,
    text: "Guarda la tarjeta en su teléfono. Sin apps.",
    background: "bg-step-3",
    illustration: (
      <PhoneFrame size="small" label="Botones para añadir la tarjeta a Apple Wallet y Google Wallet">
        <PassScreen withGreeting={false} />
      </PhoneFrame>
    ),
    illustrationPosition: PHONE_POSITION,
  },
  {
    number: 4,
    text: "Tú sellas y, al completarla, canjea su premio.",
    background: "bg-step-4",
    illustration: (
      <PhoneFrame size="small" label="La cámara del negocio escaneando la tarjeta y el aviso de sello añadido">
        <ScanScreen />
      </PhoneFrame>
    ),
    illustrationPosition: PHONE_POSITION,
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
