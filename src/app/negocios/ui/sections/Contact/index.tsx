import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";
import { TrialNote } from "../../TrialNote";
import { WhatsAppButton } from "../../WhatsAppButton";

export function Contact() {
  return (
    <section className="flex flex-col gap-5 pt-20 pb-8 lg:items-center lg:gap-6 lg:pt-40 lg:pb-12">
      <div className="flex flex-col gap-2 lg:items-center lg:gap-3">
        <h2 className="font-display text-[40px] leading-11 font-semibold tracking-[-0.04em] text-text lg:text-[64px] lg:leading-[68px]">
          ¿Hablamos?
        </h2>
        <p className="text-base text-pretty text-text-muted lg:text-lg">Escríbenos y en 1 hora tu tarjeta puede estar lista.</p>
      </div>
      <div className="flex flex-col gap-3 lg:items-center">
        <WhatsAppButton fitOnDesktop />
        <TrialNote />
      </div>
      <p className="self-center text-base text-text-muted">
        o escribe a{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-primary underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
      </p>
      <Link href="/legal" className="self-center pt-12 text-sm text-text-muted underline underline-offset-4">
        Aviso legal y privacidad
      </Link>
    </section>
  );
}
