import type { ReactNode } from "react";

const VARIANTS = {
  danger: { circle: "bg-danger-bg text-danger-text", role: "alert" },
  success: { circle: "bg-success-bg text-success-text", role: "status" },
  reward: { circle: "bg-primary text-on-primary", role: "status" },
};

const ALIGNMENTS = {
  start: "",
  center: "items-center text-center text-balance",
};

type NoticeProps = {
  variant: keyof typeof VARIANTS;
  align?: keyof typeof ALIGNMENTS;
  icon: ReactNode;
  title: string;
  children?: ReactNode;
};

export function Notice({ variant, align = "start", icon, title, children }: NoticeProps) {
  const { circle, role } = VARIANTS[variant];

  return (
    <div role={role} className={`flex flex-col gap-5 ${ALIGNMENTS[align]}`}>
      <div className={`flex size-14 items-center justify-center rounded-full [&>svg]:size-7 ${circle}`}>{icon}</div>
      <div className={`flex flex-col gap-2 ${ALIGNMENTS[align]}`}>
        <h1 className="font-display text-2xl leading-7.5 font-semibold tracking-display text-balance text-text">
          {title}
        </h1>
        {children && <p className="text-base text-text-muted">{children}</p>}
      </div>
    </div>
  );
}
