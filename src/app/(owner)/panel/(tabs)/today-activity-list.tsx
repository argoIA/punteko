import { listTodayActivity } from "@/lib/today/today-activity";
import { ActivityRow } from "./activity-row";

export async function TodayActivityList() {
  const activity = await listTodayActivity();

  if (activity.length === 0) {
    return <p className="px-4 py-6 text-sm text-neutral-500">Hoy aún no hay sellos ni canjes</p>;
  }

  return (
    <ul className="divide-y divide-neutral-100">
      {activity.map((entry) => (
        <ActivityRow key={`${entry.kind}-${entry.id}`} entry={entry} />
      ))}
    </ul>
  );
}
