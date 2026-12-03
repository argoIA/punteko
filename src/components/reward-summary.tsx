import { GiftIcon } from "./gift-icon";

type RewardSummaryProps = {
  description: string;
  stampsRequired: number;
};

export function RewardSummary({ description, stampsRequired }: RewardSummaryProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <GiftIcon className="size-7" />
      <p className="mt-2.5 text-sm text-white/85">
        Completa {stampsRequired} sellos y consigue
      </p>
      <p className="text-3xl font-semibold tracking-tight text-balance">{description}</p>
    </div>
  );
}
