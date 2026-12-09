type PromotionsStatusProps = {
  accepted: boolean;
};

export function PromotionsStatus({ accepted }: PromotionsStatusProps) {
  return (
    <span
      className={`flex items-center gap-1.5 text-xs whitespace-nowrap ${accepted ? "text-success-text" : "text-text-muted"}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 shrink-0 rounded-full ${accepted ? "bg-success-text" : "bg-border-strong"}`}
      />
      {accepted ? "Acepta" : "No acepta"}
    </span>
  );
}
