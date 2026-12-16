import { CONTACT_WHATSAPP_URL } from "@/lib/site";
import { WhatsAppIcon } from "./whatsapp-icon";

type WhatsAppButtonProps = {
  fitOnDesktop?: boolean;
};

export function WhatsAppButton({ fitOnDesktop = false }: WhatsAppButtonProps) {
  return (
    <a
      href={CONTACT_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex min-h-13 w-full shrink-0 items-center justify-center gap-2 rounded-control bg-success-text px-6 py-3 text-base font-semibold text-on-primary hover:bg-success-text/90 active:bg-success-text/80 ${fitOnDesktop ? "lg:w-fit" : ""}`}
    >
      <WhatsAppIcon />
      Escríbenos por WhatsApp
    </a>
  );
}
