import { useEffect, useState } from "react";
import { Button } from "primereact/button";
import StatsGrid from "../components/ui/StatGrid";
import type { Stat } from "../types/statTypes";
import AppTable from "../components/ui/AppTable";
import type { AppUser } from "../types/AppUserTypes";
import { getAppUsers } from "../services/appUserService";
import { formatDateTime } from "../util/dateUtil";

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
  const [appUsers, setAppUsers] = useState<AppUser[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadAppUsers() {
      try {
        const users = await getAppUsers();
        if (isMounted) setAppUsers(users);
      } catch (err: unknown) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Unable to load app users.",
          );
        }
      }
    }

    void loadAppUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="page-container py-4 space-y-2">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">App Users</h2>
          <p className="text-sm text-ink-faint">
            Manage admins and their access.
          </p>
        </div>

        <Button label="Add Admin" />
      </div>

      <StatsGrid data={appUserMockData} />

      <AppTable
        data={appUsers}
        columns={[
          { field: "email", header: "Email" },
          { field: "displayName", header: "Name" },
          { field: "employee", header: "Employee Group" },
          { field: "team", header: "Team" },
          {
            field: "lastLoginedAt",
            header: "Last Login At",
            body: (user) =>
              user.lastLoginedAt ? formatDateTime(user.lastLoginedAt) : "—",
          },
          { field: "isActive", header: "Active" },
        ]}
      />
    </div>
  );
}
