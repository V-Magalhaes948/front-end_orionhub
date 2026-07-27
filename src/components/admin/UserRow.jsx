import { memo } from "react";
import { Wallet, ShieldOff, ShieldCheck, Trash2, Crown } from "lucide-react";
import { PlanBadge, StatusBadge, TrialBadge } from "./StatusBadge";

function initials(name) {
  return name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function UserRowBase({ user, onEditPlan, onToggleStatus, onDelete }) {
  const isSuspended = user.account_status === "suspended";
  const isDeleted = user.account_status === "deleted";

  return (
    <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center justify-center size-8 rounded-full text-xs font-medium shrink-0 ${
              user.is_admin
                ? "bg-amber-500/15 text-amber-300"
                : "bg-violet-500/15 text-violet-300"
            }`}
          >
            {initials(user.name)}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-medium text-white truncate">
                {user.name}
              </span>
              {user.is_admin && (
                <span
                  title="Conta administrativa"
                  className="flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/10 text-amber-300 border border-amber-500/30 shrink-0"
                >
                  <Crown size={10} />
                  Admin
                </span>
              )}
            </div>
            <div className="text-xs text-zinc-500 truncate">{user.email}</div>
          </div>
        </div>
      </td>
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          <PlanBadge plan={user.plan} />
          <TrialBadge
            planStatus={user.plan_status}
            planExpiresAt={user.plan_expires_at}
          />
        </div>
      </td>
      <td className="px-4 py-3.5">
        <StatusBadge status={user.account_status} />
      </td>
      <td className="px-4 py-3.5 text-xs text-zinc-400 tabular-nums">
        {user.plan_expires_at
          ? new Date(user.plan_expires_at).toLocaleDateString("pt-BR")
          : "—"}
      </td>
      <td className="px-4 py-3.5 text-xs text-zinc-500 tabular-nums">
        {new Date(user.created_at).toLocaleDateString("pt-BR")}
      </td>
      <td className="px-4 py-3.5">
        <div className="flex items-center justify-end gap-1">
          <button
            onClick={() => onEditPlan(user)}
            disabled={isDeleted}
            title="Alterar plano"
            className="flex items-center justify-center size-8 rounded-lg text-zinc-400 hover:text-violet-300 hover:bg-violet-500/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
          >
            <Wallet size={15} />
          </button>
          <button
            onClick={() => onToggleStatus(user)}
            disabled={isDeleted || user.is_admin}
            title={
              user.is_admin
                ? "Contas admin não podem ser suspensas"
                : isSuspended
                  ? "Reativar conta"
                  : "Suspender conta"
            }
            className={`flex items-center justify-center size-8 rounded-lg transition-colors disabled:opacity-30 disabled:hover:bg-transparent ${
              isSuspended
                ? "text-zinc-400 hover:text-emerald-300 hover:bg-emerald-500/10"
                : "text-zinc-400 hover:text-amber-300 hover:bg-amber-500/10"
            }`}
          >
            {isSuspended ? <ShieldCheck size={15} /> : <ShieldOff size={15} />}
          </button>
          <button
            onClick={() => onDelete(user)}
            disabled={isDeleted || user.is_admin}
            title={
              user.is_admin
                ? "Contas admin não podem ser excluídas"
                : "Excluir conta"
            }
            className="flex items-center justify-center size-8 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-500/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </td>
    </tr>
  );
}

export const UserRow = memo(UserRowBase);
