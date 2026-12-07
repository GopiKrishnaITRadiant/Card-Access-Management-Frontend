import { useLocation } from "react-router-dom";
import UserAvatar from "../ui/UseAvatar";

const routeTitles: Record<string, string> = {
  "/": "Overview",
  "/cards": "Cards",
};

export default function Topbar({ onMenu }: { onMenu: () => void }) {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const lastSegment = normalizedPath.split("/").filter(Boolean).pop();

  const current =
    routeTitles[normalizedPath] ??
    (lastSegment
      ? lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1)
      : "Overview");

  return (
    <header className="flex items-center justify-between border-b border-line bg-surface px-4 py-4 sm:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-ctl border border-line lg:hidden"
          onClick={onMenu}
          aria-label="Open menu"
        >
          <i className="pi pi-bars" aria-hidden="true" />
        </button>

        <p className="text-sm text-ink-muted">
          Workspace <span className="mx-2 text-ink-faint">/</span>
          <span className="text-ink">{current}</span>
        </p>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <button
          type="button"
          className="relative"
          aria-label="Notifications"
        >
          <i className="pi pi-bell text-lg text-ink-muted" aria-hidden="true" />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-danger" />
        </button>

        <div className="flex items-center gap-3 border-l border-line pl-4 sm:pl-6">
          <UserAvatar initials="JD" />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold leading-tight">Jordan Davis</p>
            <p className="text-xs text-ink-faint">Workspace admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}