import { Button } from "primereact/button";
import StatsGrid from "../components/ui/StatGrid";
import AppTable from "../components/ui/AppTable";

export default function DoorsPage() {
  return (
    <div className="page-container py-2 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Doors & Spaces</h2>
          <p className="text-sm text-ink-faint">
            Manage doors, spaces, and their access permissions.
          </p>
        </div>
        <Button icon="pi pi-plus" label="add door/space" />
      </div>
      <StatsGrid />
      <AppTable
        data={[]}
        loading={false}
        totalRecords={0}
        first={0}
        rows={10}
        onPageChange={() => {}}
        columns={[
          { field: "name", header: "Name" },
          { field: "type", header: "Type" },
          { field: "status", header: "Status" },
          { field: "actions", header: "Actions" },
        ]}
      />
    </div>
  );
}
