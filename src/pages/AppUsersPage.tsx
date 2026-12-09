import { Button } from "primereact/button";
import StatsGrid from "../components/ui/StatGrid";
import type { Stat } from "../types/statTypes";
import AppTable from "../components/ui/AppTable";

const appUserMockData: Stat[] = [
  {
    label: "All Admins",
    value: "12",
    note: "Administrators with system access",
    tone: "brand",
    icon: "pi pi-users",
  },
  {
    label: "Active Admins",
    value: "10",
    note: "Currently active accounts",
    tone: "success",
    icon: "pi pi-user",
  },
  {
    label: "Pending Invitations",
    value: "2",
    note: "Invitations awaiting acceptance",
    tone: "warning",
    icon: "pi pi-envelope",
  },
  {
    label: "Access Reviews",
    value: "3",
    note: "Require your attention",
    tone: "warning",
    icon: "pi pi-shield",
  },
];

export default function AppUsers() {
  return (
    <div className="page-container py-4 space-y-2">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">App Users</h2>
          <p className="text-sm text-ink-faint">
            Manage Admins and their access.
          </p>
        </div>

        <Button>Add Admin</Button>
      </div>
      <StatsGrid data={appUserMockData}/>
      <AppTable
      data={[]}
        columns={[{ field: "employeeCode", header: "Employee Code" },
          { field: "employeeName", header: "Employee Name" },
          { field: "companyId", header: "Company ID" },
          { field: "department", header: "Department" },
          { field: "lastLoginat", header: "Last LoginAt" },
          { field: "status", header: "Status" },
          { field: "isActive", header: "Active" }
        ]}
      />
    </div>
  );
}
