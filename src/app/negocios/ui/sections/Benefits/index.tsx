import { BellIcon } from "@/components/icons/BellIcon";
import { ChartIcon } from "@/components/icons/ChartIcon";
import { ChatIcon } from "@/components/icons/ChatIcon";
import { ClockIcon } from "@/components/icons/ClockIcon";
import { PhoneIcon } from "@/components/icons/PhoneIcon";
import { ScanIcon } from "@/components/icons/ScanIcon";
import { UsersIcon } from "@/components/icons/UsersIcon";
import { BenefitRow } from "../BenefitRow";
import { SectionHeading } from "../../SectionHeading";

const ICON_CLASS = "size-6 [stroke-width:1.75]";

const BENEFITS = [
  { icon: <PhoneIcon className={ICON_CLASS} />, title: "No se pierde:", detail: "tu tarjeta va siempre en su teléfono." },
  { icon: <UsersIcon className={ICON_CLASS} />, title: "Tus clientes, tus contactos:", detail: "cada registro te deja su nombre y su email." },
  { icon: <BellIcon className={ICON_CLASS} />, title: "Avisa a tus clientes más fieles:", detail: "tus novedades llegan al teléfono de quienes aceptaron recibirlas." },
  { icon: <ScanIcon className={ICON_CLASS} />, title: "Sin aparatos:", detail: "sellas con la cámara de tu teléfono." },
  { icon: <ChartIcon className={ICON_CLASS} />, title: "Un panel sencillo:", detail: "clientes, sellos y canjes del día." },
  { icon: <ClockIcon className={ICON_CLASS} />, title: "Lista en 1 hora:", detail: "diseñamos tu tarjeta por ti." },
  { icon: <ChatIcon className={ICON_CLASS} />, title: "Soporte directo:", detail: "nos escribes por WhatsApp y te respondemos." },
];

export function Benefits() {
  return (
    <section className="flex flex-col gap-7 pt-20 lg:flex-row lg:justify-between lg:pt-35">
      <SectionHeading title="Por qué Punteko" />
      <ul className="flex flex-col gap-5 lg:w-[560px] lg:flex-row lg:flex-wrap lg:gap-8">
        {BENEFITS.map((benefit) => (
          <BenefitRow key={benefit.title} {...benefit} />
        ))}
      </ul>
    </section>
  );
}
