import type { ComponentProps, ReactNode } from "react";
import { StampLoader } from "./stamp-loader";

const VARIANTS = {
  primary:
    "h-13 w-full px-6 text-base bg-primary text-on-primary enabled:hover:bg-primary-hover enabled:active:bg-primary-pressed",
  secondary:
    "h-13 w-full px-6 text-base border-2 border-border-strong bg-bg text-text enabled:hover:bg-surface-hover enabled:active:bg-surface-active",
  ghost: "h-11 px-3 text-sm text-text enabled:hover:bg-surface-hover enabled:active:bg-surface-active",
  danger:
    "h-13 w-full px-6 text-base bg-danger-solid text-on-primary enabled:hover:bg-danger-hover enabled:active:bg-danger-pressed",
};

const ON_COLOR_VARIANTS = new Set<keyof typeof VARIANTS>(["primary", "danger"]);

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof VARIANTS;
  underline?: boolean;
  isPending?: boolean;
  pendingLabel?: string;
  pendingIcon?: ReactNode;
};

export function Button({
  variant = "primary",
  underline = false,
  isPending = false,
  pendingLabel,
  pendingIcon,
  disabled,
  className = "",
  children,
  ...buttonProps
}: ButtonProps) {
  const pendingContent = pendingIcon ?? <StampLoader tone={ON_COLOR_VARIANTS.has(variant) ? "onPrimary" : "default"} />;

  return (
    <button
      disabled={disabled || isPending}
      aria-busy={isPending}
      className={`flex shrink-0 items-center justify-center gap-2 rounded-control font-semibold ${VARIANTS[variant]} ${underline ? "underline underline-offset-3" : ""} ${isPending ? "" : "disabled:opacity-50"} ${className} cursor-pointer disabled:cursor-not-allowed`}
      {...buttonProps}
    >
      {isPending ? (
        <>
          {pendingContent}
          {pendingLabel && <span className="sr-only">{pendingLabel}</span>}
        </>
      ) : (
        children
      )}
    </button>
  );
}
