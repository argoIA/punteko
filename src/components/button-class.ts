const BUTTON_VARIANTS = {
  primary:
    "min-h-13 w-full px-6 py-3 text-base text-center text-balance bg-primary text-on-primary not-disabled:hover:bg-primary-hover not-disabled:active:bg-primary-pressed",
  secondary:
    "min-h-13 w-full px-6 py-3 text-base text-center text-balance border-2 border-border-strong bg-bg text-text not-disabled:hover:bg-surface-hover not-disabled:active:bg-surface-active",
  ghost: "h-11 px-3 text-sm text-text not-disabled:hover:bg-surface-hover not-disabled:active:bg-surface-active",
  danger:
    "min-h-13 w-full px-6 py-3 text-base text-center text-balance bg-danger-solid text-on-primary not-disabled:hover:bg-danger-hover not-disabled:active:bg-danger-pressed",
};

export type ButtonVariant = keyof typeof BUTTON_VARIANTS;

export function buttonClass(variant: ButtonVariant): string {
  return `flex shrink-0 items-center justify-center gap-2 rounded-control font-semibold ${BUTTON_VARIANTS[variant]}`;
}
