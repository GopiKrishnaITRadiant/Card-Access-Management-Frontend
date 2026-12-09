import AppTable from "../components/ui/AppTable";
import StatsGrid from "../components/ui/StatGrid";

export default function ActivityLogs() {
  return (
    <div className="page-container py-4 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Activity Logs</h2>
          <p className="text-sm text-ink-faint">
            Logs of employee accesses
          </p>
        </div>
      </div>
        <StatsGrid/>
        <AppTable
          data={[]}
          columns={[]}
        />
    </div>
  );
}
