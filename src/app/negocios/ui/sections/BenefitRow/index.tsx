import type { ReactNode } from "react";

type BenefitRowProps = {
  icon: ReactNode;
  title: string;
  detail: string;
};

export function BenefitRow({ icon, title, detail }: BenefitRowProps) {
  return (
    <li className="flex items-start gap-3.5 lg:w-[264px]">
      <span className="flex size-6 shrink-0 text-primary">{icon}</span>
      <p className="text-base text-pretty text-text-muted">
        <strong className="font-semibold text-text">{title}</strong> {detail}
      </p>
    </li>
  );
}
