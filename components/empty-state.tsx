import { SearchX } from "lucide-react";

interface EmptyStateProps {
  title: string;
}

export function EmptyState({ title }: EmptyStateProps) {
  return (
    <div className="grid min-h-72 place-items-center rounded-2xl border border-dashed border-border bg-card/50 px-6 text-center">
      <div>
        <SearchX className="mx-auto mb-4 size-8 text-muted" />
        <p className="text-base font-medium text-foreground">{title}</p>
      </div>
    </div>
  );
}
