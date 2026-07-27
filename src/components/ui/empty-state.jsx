import { cn } from "@/lib/utils";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-muted/20 py-16 text-center",
        className,
      )}
    >
      <div className="flex size-14 items-center justify-center rounded-2xl bg-muted">
        <Icon className="size-6 text-muted-foreground" />
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground mt-0.5 max-w-xs">
          {description}
        </p>
      </div>
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
}

export function SkeletonCard({ lines = 2 }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 flex items-center gap-3 animate-pulse">
      <div className="size-10 rounded-lg bg-muted shrink-0" />
      <div className="flex flex-col gap-2 flex-1">
        <div className="h-3 w-1/3 rounded-full bg-muted" />
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="h-2.5 w-1/2 rounded-full bg-muted" />
        ))}
      </div>
      <div className="flex gap-2">
        <div className="h-8 w-16 rounded-lg bg-muted" />
        <div className="h-8 w-8 rounded-lg bg-muted" />
      </div>
    </div>
  );
}

export function ErrorState({ onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-destructive/20 bg-destructive/5 py-12 text-center">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-destructive/10">
        <span className="text-2xl">⚠️</span>
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">Algo deu errado</p>
        <p className="text-xs text-muted-foreground mt-0.5">
          Não foi possível carregar os dados.
        </p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-xs font-medium text-primary hover:underline mt-1"
        >
          Tentar novamente
        </button>
      )}
    </div>
  );
}
