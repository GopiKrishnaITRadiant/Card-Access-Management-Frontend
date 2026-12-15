import { useRef, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Avatar } from "primereact/avatar";
import { Menu } from "primereact/menu";

import applicationLogo from "../../assets/RadiantLogo.png";
import { useAuth } from "../../auth/authContext";
import CustomDialog from "../common/Dialouge";

export type NavItem = {
  label: string;
  icon: string;
  path: string;
  end?: boolean;
  badge?: number;
};

export type NavGroup = {
  group: string;
  items: NavItem[];
};

export type DashboardLayoutConfig = {
  brandTitle: string;
  brandSubtitle?: string;
  portalLabel: string;
  navGroups: NavGroup[];
  profilePath: string;
  settingsPath: string;
  notificationsBadge?: string | number;
  sidebarWidthOpen?: string;
};

type Props = {
  config?: DashboardLayoutConfig;
};

export const dashboardLayoutConfig: DashboardLayoutConfig = {
  brandTitle: "IT Radiant",
  brandSubtitle: "Card Access Management System",
  portalLabel: "Overview",
  profilePath: "/profile",
  settingsPath: "/settings",
  navGroups: [
    {
      group: "Overview",
      items: [
        {
          label: "Dashboard",
          icon: "pi pi-home",
          path: "/overview",
          end: true,
        },
      ],
    },
    {
      group: "Operations",
      items: [
        {
          label: "Access Cards",
          icon: "pi pi-id-card",
          path: "/access-cards",
        },
        {
          label: "Doors & Spaces",
          icon: "pi pi-lock",
          path: "/doors",
        },
      ],
    },
    {
      group: "Management",
      items: [
        {
          label: "People",
          icon: "pi pi-users",
          path: "/people",
        },
        {
          label: "App Users",
          icon: "pi pi-user",
          path: "/app-user",
        },
      ],
    },
    {
      group: "Reports",
      items: [
        {
          label: "Activity Logs",
          icon: "pi pi-list",
          path: "/activity-logs",
        },
      ],
    },
  ],
};

export default function DashboardLayout({
  config = dashboardLayoutConfig,
}: Props) {
  const {
    brandTitle,
    brandSubtitle,
    portalLabel,
    navGroups,
    profilePath,
    settingsPath,
    sidebarWidthOpen = "w-60",
  } = config;

  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const menuRef = useRef<Menu | null>(null);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [logoutDialogVisible, setLogoutDialogVisible] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const userInitial =
    (user?.displayName ?? "").trim().charAt(0) ||
    (user?.email ?? "").trim().charAt(0) ||
    "U";

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await logout();
      setLogoutDialogVisible(false);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  const userMenuItems = [
    {
      label: user?.displayName || "Account",
      items: [
        {
          label: "Profile",
          icon: "pi pi-user",
          command: () => navigate(profilePath),
        },
        {
          label: "Settings",
          icon: "pi pi-cog",
          command: () => navigate(settingsPath),
        },
        { separator: true },
        {
          label: "Logout",
          icon: "pi pi-sign-out",
          command: () => setLogoutDialogVisible(true),
        },
      ],
    },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <aside
        className={`flex flex-col bg-card border-r border-border transition-all duration-300 shrink-0 ${
          sidebarOpen ? sidebarWidthOpen : "w-16"
        }`}
      >
        <div className="flex items-center gap-3 px-4 border-b border-border shrink-0">
          <div className="w-16 h-16 flex items-center justify-center shrink-0">
            <img
              src={applicationLogo}
              alt="Application Logo"
              className="w-full h-full object-contain"
            />
          </div>

          {sidebarOpen && (
            <div>
              <p className="font-bold text-foreground text-sm leading-tight">
                {brandTitle}
              </p>
              {brandSubtitle && (
                <p className="text-xs text-muted-foreground leading-tight">
                  {brandSubtitle}
                </p>
              )}
            </div>
          )}
        </div>

        <nav className="flex-1 py-2 overflow-y-auto">
          {navGroups.map((group) => (
            <div key={group.group} className="mb-4">
              {sidebarOpen && (
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-4 mb-1">
                  {group.group}
                </p>
              )}

              <div className="space-y-0.5 px-2">
                {group.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.end ?? false}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors relative ${
                        isActive
                          ? "bg-primary text-white"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <i className={`${item.icon} text-base shrink-0`} />

                        {sidebarOpen && (
                          <span className="flex-1 truncate">{item.label}</span>
                        )}

                        {item.badge !== undefined && item.badge > 0 && (
                          <span
                            className={`text-xs font-bold px-1.5 py-0.5 rounded-full leading-none shrink-0 ${
                              isActive
                                ? "bg-white text-primary"
                                : "bg-red-500 text-white"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-border p-3 space-y-2">
          {sidebarOpen && (
            <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg">
              <Avatar
                label={userInitial.toUpperCase()}
                size="normal"
                shape="circle"
                className="bg-primary text-white shrink-0"
              />

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate leading-tight">
                  {user?.displayName ?? "User"}
                </p>
                <p className="text-xs text-muted-foreground leading-tight capitalize">
                  {user?.role ?? ""}
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setSidebarOpen((previous) => !previous)}
            aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors text-sm"
          >
            <i
              className={`pi ${
                sidebarOpen ? "pi-chevron-left" : "pi-chevron-right"
              } text-xs`}
            />
            {sidebarOpen && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      <div className="flex flex-col flex-1 overflow-hidden">
        <header className="h-16 flex items-center justify-between px-6 bg-card border-b border-border shrink-0">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
            {portalLabel}
          </p>

          <div className="flex items-center gap-2">
            <Menu model={userMenuItems} popup ref={menuRef} />

            <button
              type="button"
              onClick={(event) => menuRef.current?.toggle(event)}
              aria-label="Open user menu"
              className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-muted transition-colors"
            >
              <Avatar
                label={userInitial.toUpperCase()}
                size="normal"
                shape="circle"
                className="bg-primary text-white"
              />

              <div className="text-left hidden md:block">
                <p className="text-sm font-medium text-foreground leading-tight">
                  {user?.displayName ?? "User"}
                </p>
                <p className="text-xs text-muted-foreground leading-tight capitalize">
                  {user?.role ?? ""}
                </p>
              </div>

              <i className="pi pi-chevron-down text-xs text-muted-foreground" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      <CustomDialog
        visible={logoutDialogVisible}
        title="Log out?"
        description="Are you sure you want to log out of your account?"
        onHide={() => {
          if (!loggingOut) setLogoutDialogVisible(false);
        }}
        onConfirm={() => void handleLogout()}
        confirmLabel="Log out"
        confirmSeverity="danger"
        loading={loggingOut}
      />
    </div>
  );
}