import Image from "next/image";
import { Badge } from "@/components/badge";
import appleWalletIcon from "./apple-wallet-icon.svg";
import { Annotation } from "./annotation";
import { SectionHeading } from "./section-heading";

const ANNOTATIONS = [
  { label: "Tu logo", left: 23, top: 87, lineWidth: 205 },
  { label: "Tus sellos", left: 192, top: 128, lineWidth: 36 },
  { label: "Tu premio", left: 166, top: 196, lineWidth: 62 },
  { label: "Su QR", left: 154, top: 280, lineWidth: 74 },
  { label: "Tu regla", left: 134, top: 354, lineWidth: 94 },
];

export function BrandedCard() {
  return (
    <section className="flex flex-col gap-8 pt-20 lg:flex-row lg:items-center lg:justify-between lg:pt-35">
      <SectionHeading title="Tu tarjeta, con tu marca">
        Tu logo, tus colores, tus sellos, tu premio y tus reglas. La diseñamos por ti.
      </SectionHeading>
      <figure className="relative h-[390px] w-[350px] shrink-0 lg:[zoom:1.3]">
        <figcaption className="absolute top-0 left-0">
          <Badge variant="inverse" size="xs">
            <Image src={appleWalletIcon} alt="" className="h-2.5 w-auto" />
            Ejemplo en Apple Wallet
          </Badge>
        </figcaption>
        <Image
          src="/negocios/pase-apple-wallet.webp"
          alt="Tarjeta de sellos de Casa Lisa en Apple Wallet: 2 de 6 sellos, faltan 4 para un tiramisú della casa"
          width={230}
          height={290}
          className="absolute top-11 left-0 rounded-xl shadow-[0_1px_2px_rgb(0_0_0/8%),0_8px_24px_rgb(0_0_0/12%)]"
        />
        <p className="absolute top-[354px] left-0 text-sm leading-5 text-text-muted">1 sello por consumo</p>
        {ANNOTATIONS.map((annotation) => (
          <Annotation key={annotation.label} {...annotation} />
        ))}
      </figure>
    </section>
  );
}
