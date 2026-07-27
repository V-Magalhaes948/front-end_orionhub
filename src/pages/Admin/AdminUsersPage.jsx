import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";

import { useAdminUsers } from "../../hooks/admin/useAdminUsers";
import { usePlans } from "../../hooks/plans/usePlans";
import { UserTable } from "../../components/admin/UserTable";
import { PlanEditModal } from "../../components/admin/PlanEditModal";
import { SuspendModal } from "../../components/admin/SuspendModal";
import { DeleteConfirmModal } from "../../components/admin/DeleteConfirmModal";

export function AdminUsersPage() {
  const {
    users,
    total,
    page,
    pages,
    setPage,
    search,
    setSearch,
    planFilter,
    setPlanFilter,
    statusFilter,
    setStatusFilter,
    loading,
    updatePlan,
    updateStatus,
    deleteAccount,
  } = useAdminUsers();

  const { plans } = usePlans();

  const [planModalUser, setPlanModalUser] = useState(null);
  const [suspendModalUser, setSuspendModalUser] = useState(null);
  const [deleteModalUser, setDeleteModalUser] = useState(null);

  return (
    <div className="min-h-screen bg-[#0A0A0F] px-6 py-8 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-300 transition-colors mb-4"
        >
          <ArrowLeft size={14} />
          Voltar ao dashboard
        </Link>
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-white">Usuários</h1>
          <p className="text-sm text-zinc-500 mt-1">
            {total} usuários cadastrados
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Buscar por nome ou e-mail..."
              className="w-full rounded-lg border border-white/10 bg-white/5 pl-9 pr-3 py-2 text-sm text-white outline-none focus:border-violet-500/50"
            />
          </div>

          <select
            value={planFilter}
            onChange={(e) => {
              setPlanFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300 outline-none focus:border-violet-500/50"
          >
            <option value="">Todos os planos</option>
            {plans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300 outline-none focus:border-violet-500/50"
          >
            <option value="">Todos os status</option>
            <option value="active">Ativo</option>
            <option value="suspended">Suspenso</option>
            <option value="deleted">Excluído</option>
          </select>
        </div>

        <UserTable
          users={users}
          loading={loading}
          onEditPlan={setPlanModalUser}
          onToggleStatus={(user) => {
            if (user.account_status === "deleted") return;
            setSuspendModalUser(user);
          }}
          onDelete={setDeleteModalUser}
        />

        {pages > 1 && (
          <div className="flex items-center justify-between mt-4">
            <span className="text-xs text-zinc-500">
              Página {page} de {pages}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 rounded-lg border border-white/10 text-zinc-400 hover:bg-white/5 disabled:opacity-30"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => setPage((p) => Math.min(pages, p + 1))}
                disabled={page === pages}
                className="p-2 rounded-lg border border-white/10 text-zinc-400 hover:bg-white/5 disabled:opacity-30"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {planModalUser && (
        <PlanEditModal
          user={planModalUser}
          onClose={() => setPlanModalUser(null)}
          onConfirm={(planId, durationDays, addonId, addonDurationDays) =>
            updatePlan(
              planModalUser.id,
              planId,
              durationDays,
              addonId,
              addonDurationDays,
            )
          }
        />
      )}

      {suspendModalUser && (
        <SuspendModal
          user={suspendModalUser}
          onClose={() => setSuspendModalUser(null)}
          onConfirm={(reason) =>
            updateStatus(
              suspendModalUser.id,
              suspendModalUser.account_status === "suspended"
                ? "active"
                : "suspended",
              reason,
            )
          }
        />
      )}

      {deleteModalUser && (
        <DeleteConfirmModal
          user={deleteModalUser}
          onClose={() => setDeleteModalUser(null)}
          onConfirm={() => deleteAccount(deleteModalUser.id)}
        />
      )}
    </div>
  );
}
