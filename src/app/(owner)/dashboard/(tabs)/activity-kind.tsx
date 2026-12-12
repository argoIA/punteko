import { GiftIcon } from "@/components/gift-icon";
import { StampIcon } from "@/components/stamp-icon";
import { UserIcon } from "@/components/user-icon";
import type { ActivityEntry } from "@/lib/today/today-activity";

const kinds = {
  stamp: { label: "Sello", Icon: StampIcon, circleClass: "bg-surface text-text" },
  redemption: { label: "Canje", Icon: GiftIcon, circleClass: "bg-primary text-on-primary" },
  signup: { label: "Alta", Icon: UserIcon, circleClass: "bg-success-text text-on-primary" },
} as const;

type ActivityKindProps = {
  kind: ActivityEntry["kind"];
};

export function ActivityKind({ kind }: ActivityKindProps) {
  const { label, Icon, circleClass } = kinds[kind];

  return (
    <span className="flex items-center gap-2 font-medium whitespace-nowrap text-text">
      <span className={`flex size-6 shrink-0 items-center justify-center rounded-full ${circleClass}`}>
        <Icon className="size-3.5 stroke-2" />
      </span>
      {label}
    </span>
  );
}
