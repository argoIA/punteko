import { GiftIcon } from "../icons/GiftIcon";

type RewardHeroProps = {
  description: string;
};

export function RewardHero({ description }: RewardHeroProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex size-14 items-center justify-center rounded-full bg-primary text-on-primary">
        <GiftIcon className="size-7 stroke-[1.75]" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-xs font-semibold tracking-label text-text-muted uppercase">Premio</p>
        <p className="font-display text-[32px] leading-9 font-semibold tracking-display text-balance text-text">
          {description}
        </p>
      </div>
    </div>
  );
}
