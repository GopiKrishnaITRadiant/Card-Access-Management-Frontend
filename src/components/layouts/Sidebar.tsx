import { NavLink } from "react-router-dom";
import { navigation } from "../../config/navigation";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: Props) {
  return (
    <>
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-ink/40 lg:hidden"
          onClick={onClose}
          aria-label="Close sidebar"
        />
      )}

      <aside
        aria-label="Sidebar"
        className={`fixed inset-y-0 left-0 z-40 w-sidebar shrink-0 border-r border-line bg-surface p-5 text-ink transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-3 px-1 pb-8">
          <span className="grid h-11 w-11 place-items-center rounded-ctl bg-brand text-white">
            <i className="pi pi-lock" aria-hidden="true" />
          </span>

          <div>
            <p className="font-semibold leading-tight">IT RADIANT</p>
            <p className="text-xs text-ink-faint">ACCESS CONTROL</p>
          </div>
        </div>

        <p className="px-2 pb-3 text-xs font-semibold tracking-widest text-ink-faint">
          WORKSPACE
        </p>

        <nav className="flex flex-col gap-1" aria-label="Workspace navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-ctl border-2 px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "border-transparent bg-brand-soft font-semibold text-brand-ink"
                    : "border-transparent text-ink-muted hover:bg-sidebar-hover hover:text-ink"
                }`
              }
            >
              <i className={`pi ${item.icon} text-sm`} aria-hidden="true" />
              <span className="flex-1">{item.label}</span>
              {item.dot && (
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-label="New activity" />
              )}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}