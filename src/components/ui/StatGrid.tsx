import StatCard from "./StatCard";
import type { Stat } from "../../types/statTypes";

const mock: Stat[] = [
  { label: "Active cards", value: "03", note: "Across your workspace", icon: "pi-id-card", tone: "brand" },
  { label: "People with access", value: "346", note: "12 added this month", icon: "pi-user", tone: "brand" },
  { label: "Needs attention", value: "02", note: "Review pending cards", icon: "pi-exclamation-circle", tone: "warning" },
  { label: "Doors online", value: "24 / 24", note: "All systems operational", icon: "pi-wifi", tone: "success" },
];

type StatsGridProps = {
  data?: Stat[];
};

export default function StatsGrid({ data = mock }: StatsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {data.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}