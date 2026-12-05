import { GiftIcon } from "@/components/gift-icon";
import { StampIcon } from "@/components/stamp-icon";
import type { ActivityEntry } from "@/lib/today/today-activity";
import { ClockTime } from "./clock-time";
import { ListRow } from "./list-row";

type ActivityRowProps = {
  entry: ActivityEntry;
};

export function ActivityRow({ entry }: ActivityRowProps) {
  if (entry.kind === "stamp") {
    return (
      <ListRow
        time={<ClockTime at={entry.at} />}
        icon={<StampIcon className="size-5 text-neutral-400" />}
        trailing={`${entry.stampCount} / ${entry.stampsRequired}`}
      >
        <span className="font-medium">{entry.customerName}</span>
        <span className="text-neutral-500"> · +1 sello</span>
      </ListRow>
    );
  }

  return (
    <ListRow time={<ClockTime at={entry.at} />} icon={<GiftIcon className="size-5 text-green-11" />}>
      <span className="font-medium">{entry.customerName}</span>
      <span className="text-neutral-500"> · Canjeó {entry.rewardDescription}</span>
    </ListRow>
  );
}
