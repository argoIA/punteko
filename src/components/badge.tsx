import type { ReactNode } from "react";

const BADGE_VARIANTS = {
  neutral: "bg-surface text-text-muted",
  "on-primary": "bg-on-primary/18 text-on-primary",
  primary: "bg-primary text-on-primary",
  success: "bg-success-bg text-success-text",
  inverse: "bg-text text-on-primary",
};

const BADGE_SIZES = {
  md: "h-7 px-2.5 text-sm",
  xs: "h-5 px-1.5 text-[11px]",
};

type BadgeProps = {
  variant?: keyof typeof BADGE_VARIANTS;
  size?: keyof typeof BADGE_SIZES;
  children: ReactNode;
};

export function Badge({ variant = "neutral", size = "md", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex w-fit shrink-0 items-center gap-1 rounded-full font-medium whitespace-nowrap ${BADGE_SIZES[size]} ${BADGE_VARIANTS[variant]}`}
    >
      {children}
    </span>
  );
}
