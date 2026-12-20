import { Table } from "@/components/Table";
import { listTodayActivity } from "@/lib/today/today-activity";
import { activityColumns } from "../../../lib/activity-columns";
import { ActivityRow } from "../ActivityRow";

export async function TodayActivityTable() {
  const activity = await listTodayActivity();

  return (
    <Table caption="Actividad" columns={activityColumns}>
      {activity.length === 0 ? (
        <tr>
          <td colSpan={activityColumns.length} className="px-6 py-8 text-center text-text-muted">
            Aún no hay actividad hoy
          </td>
        </tr>
      ) : (
        activity.map((entry) => <ActivityRow key={`${entry.kind}-${entry.id}`} entry={entry} />)
      )}
    </Table>
  );
}
