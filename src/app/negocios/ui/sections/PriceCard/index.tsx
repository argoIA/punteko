import { Badge } from "@/components/Badge";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { WhatsAppButton } from "../../WhatsAppButton";

const CONDITIONS = [
  "14 días gratis desde tu primer cliente. Sin pagar nada para empezar.",
  "Sin pago de alta y sin permanencia.",
  "Tu precio de fundador, para siempre.",
  "Todo lo que viene, incluido el primer año.",
  "¿Más locales? $10 al mes por cada uno.",
];

export function PriceCard() {
  return (
    <div className="flex flex-col gap-6 rounded-lg border-4 border-surface bg-bg px-6 pt-7 pb-6 lg:w-[440px]">
      <Badge variant="success">Precio fundador · 10 primeros negocios</Badge>
      <div className="flex flex-col gap-1">
        <p className="flex items-baseline gap-2">
          <span className="font-mono text-[56px] leading-[60px] font-semibold tracking-[-0.04em] text-text">$20</span>
          <span className="text-base text-text-muted">/mes por local</span>
        </p>
        <p className="text-sm text-text-muted">
          Precio normal <s className="font-mono">$30</s>
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {CONDITIONS.map((condition) => (
          <li key={condition} className="flex items-start gap-2.5 text-base text-pretty text-text">
            <CheckIcon className="mt-0.5 size-5 shrink-0 stroke-[2.25] text-success-text" />
            {condition}
          </li>
        ))}
      </ul>
      <WhatsAppButton />
    </div>
  );
}
