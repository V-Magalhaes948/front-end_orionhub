import { memo } from "react";

const PLAN_STYLES = {
  free: "bg-zinc-800 text-zinc-400 border-zinc-700",
  pro: "bg-violet-500/10 text-violet-300 border-violet-500/30",
  business: "bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/30",
};

const STATUS_STYLES = {
  active: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  suspended: "bg-red-500/10 text-red-300 border-red-500/30",
  deleted: "bg-zinc-800 text-zinc-500 border-zinc-700",
};

export const PlanBadge = memo(function PlanBadge({ plan }) {
  const key = plan?.name?.toLowerCase() ?? "free";
  const style = PLAN_STYLES[key] ?? PLAN_STYLES.free;
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${style}`}
    >
      {plan?.name ?? "Sem plano"}
    </span>
  );
});

export const StatusBadge = memo(function StatusBadge({ status }) {
  const label =
    status === "active"
      ? "Ativo"
      : status === "suspended"
        ? "Suspenso"
        : "Excluído";
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${STATUS_STYLES[status] ?? STATUS_STYLES.active}`}
    >
      {label}
    </span>
  );
});

export const TrialBadge = memo(function TrialBadge({
  planStatus,
  planExpiresAt,
}) {
  if (planStatus !== "trialing") return null;

  const daysLeft = planExpiresAt
    ? Math.max(
        0,
        Math.ceil(
          (new Date(planExpiresAt) - Date.now()) / (1000 * 60 * 60 * 24),
        ),
      )
    : null;

  return (
    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium border bg-sky-500/10 text-sky-300 border-sky-500/30">
      Trial{daysLeft !== null ? ` · ${daysLeft}d` : ""}
    </span>
  );
});
