import type { ActivityEntry } from "@/lib/today/today-activity";

type ActivityDetailProps = {
  entry: ActivityEntry;
};

export function ActivityDetail({ entry }: ActivityDetailProps) {
  if (entry.kind === "stamp") {
    return (
      <>
        Tarjeta{" "}
        <span className="font-mono">
          {entry.stampCount}/{entry.stampsRequired}
        </span>
      </>
    );
  }

  if (entry.kind === "redemption") {
    return <>{entry.rewardDescription}</>;
  }

  return <>{entry.email}</>;
}
