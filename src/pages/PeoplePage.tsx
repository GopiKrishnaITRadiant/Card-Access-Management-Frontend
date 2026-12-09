import AppTable from "../components/ui/AppTable";
import type { Employee } from "../types/employeeTypes";
import { getEmployees } from "../services/employeeService";
import { usePaginatedQuery } from "../hooks/usePaginatedQuery";
import StatsGrid from "../components/ui/StatGrid";
import { Button } from "primereact/button";
import type { Stat } from "../types/statTypes";

const peopleMockStats: Stat[] = [
  {
    label: "Total Employees",
    value: "10",
    note: "Across your organization",
    icon: "pi pi-users",
    tone: "brand",
  },
  {
    label: "Active Employees",
    value: "8",
    note: "Currently active",
    icon: "pi pi-user",
    tone: "success",
  },
  {
    label: "Inactive Employees",
    value: "2",
    note: "Not currently active",
    icon: "pi pi-ban",
    tone: "warning",
  },
  {
    label: "Pending Access",
    value: "3",
    note: "Awaiting access setup",
    icon: "pi pi-clock",
    tone: "brand",
  },
];

interface EmployeeFilters extends Record<string, unknown> {
  status?: string;
}

export default function PeoplePage() {
  const {
    data: employees,
    loading,
    totalRecords,

    page,
    rows,
    first,
    onPageChange,

    search,
    setSearch,

    filters,
    setFilter,
    clearFilters,

    refetch,
  } = usePaginatedQuery<Employee, EmployeeFilters>({
    initialFilters: {
      status: "",
    },

    fetchFn: async ({ page, rows, search, filters }) => {
      const response = await getEmployees(page, rows, search, filters.status);

      return {
        data: response.items,
        total: response.totalCount,
      };
    },

    onError: (error) => {
      console.error("Failed to load employees", error);
    },
  });

  return (
    <div className="page-container py-2 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">People</h2>
          <p className="text-sm text-ink-faint">
            Manage employees and their information.
          </p>
        </div>

        <Button>onboard employee</Button>
      </div>
      <StatsGrid data={peopleMockStats} />
      <AppTable
        data={employees}
        loading={loading}
        totalRecords={totalRecords}
        first={first}
        rows={rows}
        onPageChange={onPageChange}
        lazy
        paginator
        columns={[
          { field: "employeeCode", header: "Employee Code" },
          { field: "employeeName", header: "Employee Name" },
          { field: "companyId", header: "Company ID" },
          { field: "departmentId", header: "Department ID" },
          { field: "dateOfJoining", header: "Date of Joining" },
          { field: "status", header: "Status" },
          { field: "isActive", header: "Active" },
        ]}
      />
    </div>
  );
}
