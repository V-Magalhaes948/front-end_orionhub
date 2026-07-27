import { useState } from "react";

export function DeleteConfirmModal({ user, onClose, onConfirm }) {
  const [confirmText, setConfirmText] = useState("");
  const [saving, setSaving] = useState(false);
  const canConfirm = confirmText === user.email;

  const handleConfirm = async () => {
    setSaving(true);
    try {
      await onConfirm();
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-md rounded-2xl border border-red-500/20 bg-[#0F0F16]/90 backdrop-blur-xl p-6 shadow-2xl">
        <h3 className="text-lg font-semibold text-white mb-1">Excluir conta</h3>
        <p className="text-sm text-zinc-400 mb-4">
          Essa ação marca a conta de{" "}
          <span className="text-white">{user.email}</span> como excluída. Digite
          o e-mail pra confirmar.
        </p>
        <input
          type="text"
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          placeholder={user.email}
          className="w-full mb-5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-red-500/60"
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-zinc-400 hover:text-white"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            disabled={!canConfirm || saving}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-red-600 text-white hover:opacity-90 disabled:opacity-40"
          >
            {saving ? "Excluindo..." : "Excluir conta"}
          </button>
        </div>
      </div>
    </div>
  );
}
