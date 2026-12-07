import type { CardStatus } from "../../types/cardTypes";

const styles: Record<CardStatus, string> = {
  Active: "bg-success-soft text-success",
  Pending: "bg-warning-soft text-warning",
  Revoked: "bg-danger-soft text-danger",
};

export default function StatusBadge({ status }: { status: CardStatus }) {
  return (
    <span className={"inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold " + styles[status]}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
