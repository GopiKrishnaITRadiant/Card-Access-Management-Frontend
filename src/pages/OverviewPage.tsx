import { useMemo, useState } from "react";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import AppTable, { type ColumnType } from "../components/ui/AppTable";
import PageHeader from "../components/layouts/PageHeader";
import StatsGrid from "../components/ui/StatGrid";
import StatusBadge from "../components/ui/StatusBadge";
import UserAvatar from "../components/ui/UseAvatar";
import type { AccessCard } from "../types/cardTypes";

const recentCards: AccessCard[] = [
  {
    id: "AC-2048",
    name: "Olivia Chen",
    email: "olivia.chen@northstar.io",
    initials: "OC",
    access: "All areas",
    status: "Active",
    lastUsed: "Today, 9:42 AM",
  },
  {
    id: "AC-2047",
    name: "Marcus Brown",
    email: "marcus.brown@northstar.io",
    initials: "MB",
    access: "Office · 3F",
    status: "Active",
    lastUsed: "Today, 8:16 AM",
  },
  {
    id: "AC-2046",
    name: "Priya Patel",
    email: "priya.patel@northstar.io",
    initials: "PP",
    access: "Main office",
    status: "Pending",
    lastUsed: "Yesterday",
  },
];

const entryPoints = [
  { name: "Main entrance", location: "North wing · Lobby", icon: "pi-building" },
  { name: "East entrance", location: "East wing · Level 1", icon: "pi-key" },
  { name: "South entrance", location: "South wing · Garage", icon: "pi-car" },
];

export default function OverviewPage() {
  const [query, setQuery] = useState("");
  const filteredCards = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search) return recentCards;

    return recentCards.filter((card) =>
      `${card.name} ${card.email} ${card.id}`.toLowerCase().includes(search)
    );
  }, [query]);

  const columns = useMemo<ColumnType<AccessCard>[]>(
    () => [
      {
        field: "name",
        header: "Cardholder",
        style: { minWidth: "12rem" },
        body: (card) => (
          <div className="flex items-center gap-2.5">
            <UserAvatar initials={card.initials} />
            <div className="min-w-0">
              <p className="truncate font-semibold text-ink">{card.name}</p>
              <p className="truncate text-xs text-ink-faint">{card.email}</p>
            </div>
          </div>
        ),
      },
      { field: "id", header: "Card ID", style: { minWidth: "5.5rem" } },
      { field: "access", header: "Access level", style: { minWidth: "7rem" } },
      {
        field: "status",
        header: "Status",
        style: { minWidth: "6rem" },
        body: (card) => <StatusBadge status={card.status} />,
      },
      { field: "lastUsed", header: "Last used", style: { minWidth: "8rem" } },
    ],
    []
  );

  return (
    <section className="page-container py-2 space-y-4">
      <PageHeader
        title="Card access"
        description="A clear view of who can get in and where."
        action={
          <Button
            icon="pi pi-plus"
            label="Issue a card"
            className="w-full sm:w-auto"
          />
        }
      />

      <StatsGrid />

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(18rem,1fr)]">
        <section className="min-w-0 overflow-hidden rounded-card border border-line bg-surface shadow-card">
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-sm font-semibold text-ink">Recently issued cards</h2>
              <p className="mt-1 text-xs text-ink-faint">
                Manage cardholders and their access levels.
              </p>
            </div>
            <InputText
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search cards or people"
              aria-label="Search cards or people"
              className="sm:max-w-56"
            />
          </div>

          <AppTable
            data={filteredCards}
            columns={columns}
            dataKey="id"
            globalSearch={false}
            paginator={false}
          />
        </section>

        <section className="rounded-card border border-line bg-surface p-5 shadow-card sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-ink">Entry points</h2>
              <p className="mt-1 text-xs text-ink-faint">
                Live status across your sites.
              </p>
            </div>
            <span className="rounded-full bg-success-soft px-2.5 py-1 text-[0.65rem] font-bold tracking-wide text-success">
              ALL ONLINE
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-ctl bg-success-soft p-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-success">
              <i className="pi pi-check" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-ink">Everything looks good</p>
              <p className="mt-0.5 text-xs text-ink-muted">
                No entry points need attention.
              </p>
            </div>
          </div>

          <ul className="mt-3 divide-y divide-line">
            {entryPoints.map((point) => (
              <li key={point.name} className="flex items-center gap-3 py-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-ctl bg-page text-ink-muted">
                  <i className={`pi ${point.icon} text-sm`} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-ink">{point.name}</p>
                  <p className="mt-0.5 truncate text-xs text-ink-faint">{point.location}</p>
                </div>
                <span className="flex items-center gap-1.5 text-[0.65rem] font-semibold text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  Online
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
