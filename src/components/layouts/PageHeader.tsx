import type { ReactNode } from "react";

interface Props {
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function PageHeader({ title, description, action }: Props) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-display font-bold">{title}</h1>
        {description && (
          <p className="mt-2 text-sm text-ink-muted">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
