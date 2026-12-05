type PromotionsBadgeProps = {
  accepted: boolean;
};

export function PromotionsBadge({ accepted }: PromotionsBadgeProps) {
  if (accepted) {
    return (
      <span className="inline-flex rounded-full bg-green-3 px-2.5 py-0.5 text-xs font-medium text-green-11">
        Sí
      </span>
    );
  }

  return (
    <span className="inline-flex rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-500">
      No
    </span>
  );
}
