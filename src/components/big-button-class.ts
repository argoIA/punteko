const VARIANTS = {
  primary: "bg-neutral-900 text-white",
  secondary: "border border-neutral-400 text-neutral-900",
};

export type BigButtonVariant = keyof typeof VARIANTS;

export function bigButtonClass(variant: BigButtonVariant): string {
  return `flex h-18 w-full items-center justify-center rounded-lg px-6 text-lg font-semibold ${VARIANTS[variant]}`;
}
