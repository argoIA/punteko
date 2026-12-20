import type { ReactNode } from "react";
import { AlertIcon } from "../icons/AlertIcon";
import { CheckIcon } from "../icons/CheckIcon";

const VARIANTS = {
  success: {
    role: "status",
    background: "bg-success-bg",
    icon: <CheckIcon className="size-5 stroke-2 text-success-text" />,
  },
  danger: {
    role: "alert",
    background: "bg-danger-bg",
    icon: <AlertIcon className="size-5 stroke-2 text-danger-text" />,
  },
};

type InlineNoticeProps = {
  variant: keyof typeof VARIANTS;
  title: string;
  children?: ReactNode;
};

export function InlineNotice({ variant, title, children }: InlineNoticeProps) {
  const { role, background, icon } = VARIANTS[variant];

  return (
    <div role={role} className={`flex items-start gap-2.5 rounded-control px-3.5 py-3 text-text ${background}`}>
      <span className="flex h-6 shrink-0 items-center">{icon}</span>
      <div className="flex flex-col gap-0.5">
        <p className="text-base font-medium">{title}</p>
        {children && <p className="text-sm">{children}</p>}
      </div>
    </div>
  );
}
