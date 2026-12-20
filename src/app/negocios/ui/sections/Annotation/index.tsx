type AnnotationProps = {
  label: string;
  left: number;
  top: number;
  lineWidth: number;
};

export function Annotation({ label, left, top, lineWidth }: AnnotationProps) {
  return (
    <span className="absolute flex items-center" style={{ left, top }}>
      <span className="size-4 shrink-0 rounded-full border-2 border-on-primary bg-primary shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-primary)_20%,transparent)]" />
      <span className="h-[1.5px] shrink-0 bg-primary" style={{ width: lineWidth }} />
      <span className="pl-2 text-sm leading-5 font-medium whitespace-nowrap text-text">{label}</span>
    </span>
  );
}
