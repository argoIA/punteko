import type { ReactNode } from "react";

type ErrorNoticeProps = {
  title: string;
  children?: ReactNode;
};

export function ErrorNotice({ title, children }: ErrorNoticeProps) {
  return (
    <div
      role="alert"
      className="w-full rounded-xl border border-red-a6 bg-linear-to-b from-red-a2 to-red-a4 p-5 text-balance text-red-12 shadow-sm inset-shadow-sm inset-shadow-white"
    >
      <p className="text-xl font-semibold tracking-tight">{title}</p>
      {children && <p className="mt-1.5 text-lg">{children}</p>}
    </div>
  );
}
