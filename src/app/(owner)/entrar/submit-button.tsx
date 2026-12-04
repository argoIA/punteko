import type { ReactNode } from "react";
import { Spinner } from "@/components/spinner";

type SubmitButtonProps = {
  label: string;
  icon?: ReactNode;
  pendingLabel: string;
  isPending: boolean;
};

export function SubmitButton({ label, icon, pendingLabel, isPending }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isPending}
      className="flex h-11 items-center justify-center gap-2 rounded-full bg-neutral-900 px-6 text-sm font-semibold text-white"
    >
      {isPending ? (
        <>
          <Spinner />
          <span className="sr-only">{pendingLabel}</span>
        </>
      ) : (
        <>
          {icon}
          {label}
        </>
      )}
    </button>
  );
}
