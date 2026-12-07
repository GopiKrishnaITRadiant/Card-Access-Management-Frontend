import { useEffect, useMemo, useState } from "react";
import { InputText } from "primereact/inputtext";

import AppTable, { type ColumnType } from "../components/ui/AppTable";
import UserAvatar from "../components/ui/UseAvatar";
import StatusBadge from "../components/ui/StatusBadge";
import type { AccessCard } from "../types/cardTypes";

const CARDS_API_URL = "/api/cards";

export default function CardsPage() {
  const [cards, setCards] = useState<AccessCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadCards() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(CARDS_API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Could not load cards (${response.status})`);
        }

        const payload: unknown = await response.json();

        const records = Array.isArray(payload)
          ? payload
          : payload && typeof payload === "object"
            ? (payload as { cards?: unknown; data?: unknown }).cards ??
              (payload as { data?: unknown }).data
            : null;

        if (!Array.isArray(records)) {
          throw new Error("The cards API did not return a list of cards.");
        }

        setCards(records as AccessCard[]);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "An unexpected error occurred.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadCards();

    return () => controller.abort();
  }, []);

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();

    if (!query) return cards;

    return cards.filter((card) =>
      `${card.name ?? ""} ${card.email ?? ""} ${card.id ?? ""}`
        .toLowerCase()
        .includes(query)
    );
  }, [cards, q]);

  const columns = useMemo<ColumnType<AccessCard>[]>(
    () => [
      {
        field: "name",
        header: "Cardholder",
        style: { minWidth: "16rem" },
        body: (card) => (
          <div className="flex items-center gap-3">
            <UserAvatar initials={card.initials} />
            <div>
              <p className="font-semibold leading-tight">{card.name}</p>
              <p className="text-xs text-ink-faint">{card.email}</p>
            </div>
          </div>
        ),
      },
      {
        field: "id",
        header: "Card ID",
        style: { minWidth: "8rem" },
      },
      {
        field: "access",
        header: "Access level",
        style: { minWidth: "10rem" },
      },
      {
        field: "status",
        header: "Status",
        style: { minWidth: "8rem" },
        body: (card) => <StatusBadge status={card.status} />,
      },
      {
        field: "lastUsed",
        header: "Last used",
        style: { minWidth: "10rem" },
      },
    ],
    []
  );

  return (
    <section className="overflow-hidden rounded-card border border-line bg-surface shadow-card">
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="text-lg font-semibold">Recently issued cards</h2>
          <p className="text-sm text-ink-faint">
            Manage cardholders and their access levels.
          </p>
        </div>

        <InputText
          placeholder="Search cards or people"
          value={q}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => setQ(event.target.value)}
          aria-label="Search cards or people"
          className="w-full sm:w-80"
        />
      </div>

      {error && <p className="px-6 pb-4 text-sm text-danger">{error}</p>}

      <AppTable
        data={rows}
        columns={columns}
        loading={loading}
        globalSearch={false}
        paginator
        rows={10}
      />
    </section>
  );
}