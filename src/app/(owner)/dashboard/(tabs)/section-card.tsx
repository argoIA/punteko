import type { ReactNode } from "react";

type SectionCardProps = {
  title: string;
  children: ReactNode;
};

export function SectionCard({ title, children }: SectionCardProps) {
  return (
    <section className="rounded-xl border border-neutral-200 bg-white">
      <h2 className="border-b border-neutral-200 px-4 py-3 text-sm font-semibold">{title}</h2>
      {children}
    </section>
  );
}
