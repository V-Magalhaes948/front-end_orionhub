import { UserRow } from "./UserRow";

export function UserTable({
  users,
  loading,
  onEditPlan,
  onToggleStatus,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-zinc-500 text-sm rounded-xl border border-white/10">
        Carregando usuários...
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="flex items-center justify-center py-20 text-zinc-500 text-sm rounded-xl border border-white/10">
        Nenhum usuário encontrado
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.03]">
            <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">
              Usuário
            </th>
            <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">
              Plano
            </th>
            <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">
              Status
            </th>
            <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">
              Expira em
            </th>
            <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide">
              Criado em
            </th>
            <th className="px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide text-right">
              Ações
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              onEditPlan={onEditPlan}
              onToggleStatus={onToggleStatus}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
