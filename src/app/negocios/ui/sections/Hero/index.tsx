import { Badge } from "@/components/Badge";
import { PassScreen } from "../../mockups/PassScreen";
import { PhoneFrame } from "../../mockups/PhoneFrame";
import { TrialNote } from "../../TrialNote";
import { WhatsAppButton } from "../../WhatsAppButton";

export function Hero() {
  return (
    <section className="flex flex-col gap-6 pt-12 lg:flex-row lg:items-center lg:justify-between lg:pt-16">
      <div className="flex flex-col gap-6 lg:w-[720px] lg:gap-8">
        <div className="flex flex-col gap-3 lg:gap-5">
          <h1 className="font-display text-[40px] leading-11 font-semibold tracking-[-0.04em] text-balance text-text lg:text-[60px] lg:leading-16">
            Tus clientes vuelven más. <span className="text-primary lg:block">Y ahora sabes quiénes son.</span>
          </h1>
          <p className="text-base text-pretty text-text-muted lg:w-[440px] lg:text-lg lg:leading-7">
            Tarjetas de sellos en el teléfono de tus clientes, con Apple Wallet y Google Wallet. Y avísales de tus
            novedades con una notificación.
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:items-start">
          <WhatsAppButton fitOnDesktop />
          <TrialNote />
        </div>
      </div>
      <figure className="relative flex justify-center pt-12 pb-2 lg:w-[380px] lg:pt-0">
        <PhoneFrame size="large" label="La tarjeta de Casa Lisa lista para añadir a Apple Wallet o Google Wallet">
          <PassScreen withGreeting />
        </PhoneFrame>
        <figcaption className="absolute top-2 left-1/2 -translate-x-1/2 lg:top-20 lg:right-0 lg:left-auto lg:translate-x-0">
          <Badge>Ejemplo</Badge>
        </figcaption>
      </figure>
    </section>
  );
}
