import { useState } from "react";

export function SuspendModal({ user, onClose, onConfirm }) {
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);
  const isReactivating = user.account_status === "suspended";

  const handleConfirm = async () => {
    setSaving(true);
    try {
      await onConfirm(reason);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0F0F16]/90 backdrop-blur-xl p-6 shadow-2xl">
        <h3 className="text-lg font-semibold text-white mb-1">
          {isReactivating ? "Reativar conta" : "Suspender conta"}
        </h3>
        <p className="text-sm text-zinc-400 mb-5">
          {user.name} · {user.email}
        </p>

        {!isReactivating && (
          <>
            <label className="block text-xs font-medium text-zinc-400 mb-2">
              Motivo (opcional)
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              placeholder="Ex: Não pagamento, abuso de uso, solicitação do usuário..."
              className="w-full mb-5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-red-500/60 resize-none"
            />
          </>
        )}

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-zinc-400 hover:text-white"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            disabled={saving}
            className={`px-4 py-2 text-sm font-medium rounded-lg text-white disabled:opacity-50 ${
              isReactivating
                ? "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:opacity-90"
                : "bg-gradient-to-r from-red-500 to-red-600 hover:opacity-90"
            }`}
          >
            {saving
              ? "Processando..."
              : isReactivating
                ? "Reativar"
                : "Suspender"}
          </button>
        </div>
      </div>
    </div>
  );
}
