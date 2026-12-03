import type { ReactNode } from "react";

type PolicySectionProps = {
  title: string;
  children: ReactNode;
};

export function PolicySection({ title, children }: PolicySectionProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold text-neutral-900">{title}</h2>
      {children}
    </section>
  );
}
