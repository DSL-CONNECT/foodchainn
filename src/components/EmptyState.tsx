import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="text-center py-16 px-6">
      <div
        className="mx-auto h-20 w-20 rounded-full grid place-items-center mb-5 ring-1 ring-[var(--gold)]/25"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, oklch(0.74 0.16 75 / 0.18), oklch(0.62 0.18 145 / 0.10) 70%, transparent)",
        }}
      >
        <Icon className="h-8 w-8 text-[var(--gold)]" strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-bold tracking-tight">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground mt-2 max-w-sm mx-auto leading-relaxed">{description}</p>
      )}
      {action && <div className="mt-6 flex justify-center">{action}</div>}
      <div className="mt-8 mx-auto max-w-[160px] divider-soft" />
    </div>
  );
}