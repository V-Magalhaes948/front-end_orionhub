import { AlertTriangle } from "lucide-react";

export function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(2px)",
      }}
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-4 p-6 rounded-xl"
        style={{
          width: "min(90vw, 380px)",
          border: "1px solid rgba(124,58,237,0.25)",
          background: "var(--color-surface-raised)",
          boxShadow: "0 12px 32px rgba(0,0,0,0.4)",
        }}
      >
        <div className="flex items-start gap-3">
          <div
            className="flex items-center justify-center size-9 rounded-full shrink-0"
            style={{
              background: "rgba(251,191,36,0.12)",
              border: "1px solid rgba(251,191,36,0.3)",
            }}
          >
            <AlertTriangle className="size-4" style={{ color: "#FBBF24" }} />
          </div>
          <div className="flex flex-col gap-1">
            <p
              className="text-sm font-semibold"
              style={{
                color: "var(--color-text-primary)",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {title}
            </p>
            <p
              className="text-xs"
              style={{ color: "var(--color-text-dim)", lineHeight: 1.5 }}
            >
              {message}
            </p>
          </div>
        </div>

        <div className="flex gap-2 justify-end pt-1">
          <button
            onClick={onCancel}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 32,
              padding: "0 16px",
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              background: "transparent",
              color: "var(--color-text-dim)",
              border: "1px solid var(--color-surface-border)",
            }}
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 32,
              padding: "0 16px",
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              background: "linear-gradient(135deg, #6366F1, #7C3AED)",
              color: "#fff",
              border: "none",
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
