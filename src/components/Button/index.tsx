import type { ComponentProps, ReactNode } from "react";
import { buttonClass, type ButtonVariant } from "./button-class";
import { StampLoader } from "../stamp/StampLoader";

const ON_COLOR_VARIANTS = new Set<ButtonVariant>(["primary", "danger"]);

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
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
      className={`${buttonClass(variant)} ${underline ? "underline underline-offset-3" : ""} ${isPending ? "" : "disabled:opacity-50"} ${className} cursor-pointer disabled:cursor-not-allowed`}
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
