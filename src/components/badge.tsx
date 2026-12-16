import type { ReactNode } from "react";

const BADGE_VARIANTS = {
  neutral: "bg-surface text-text-muted",
  "on-primary": "bg-on-primary/18 text-on-primary",
  primary: "bg-primary text-on-primary",
  success: "bg-success-bg text-success-text",
};

type BadgeProps = {
  variant?: keyof typeof BADGE_VARIANTS;
  children: ReactNode;
};

export function Badge({ variant = "neutral", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex h-7 w-fit shrink-0 items-center rounded-full px-2.5 text-sm font-medium whitespace-nowrap ${BADGE_VARIANTS[variant]}`}
    >
      {children}
    </span>
  );
}
