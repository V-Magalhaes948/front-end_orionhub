import {
  Trash2,
  Wifi,
  WifiOff,
  RefreshCw,
  QrCode,
  Smartphone,
} from "lucide-react";

const STATUS = {
  connected: {
    label: "Conectado",
    Icon: Wifi,
    color: "#22c55e",
    bg: "rgba(34,197,94,0.08)",
  },
  disconnected: {
    label: "Desconectado",
    Icon: WifiOff,
    color: "#f87171",
    bg: "rgba(248,113,113,0.08)",
  },
  pending: {
    label: "Pendente",
    Icon: WifiOff,
    color: "#fbbf24",
    bg: "rgba(251,191,36,0.08)",
  },
};

export function InstanceRow({
  instance,
  isLast,
  qrcode,
  loadingQr,
  onRefreshStatus,
  onFetchQrCode,
  onDelete,
}) {
  const s = STATUS[instance.status] ?? STATUS.pending;
  const StatusIcon = s.Icon;

  return (
    <div
      className="flex flex-col"
      style={{
        borderBottom: isLast ? "none" : "1px solid var(--color-surface-border)",
      }}
    >
      <div className="flex items-center gap-4 px-4 py-3.5">
        <div
          className="flex size-9 items-center justify-center rounded-lg shrink-0"
          style={{ background: s.bg }}
        >
          <Smartphone className="size-4" style={{ color: s.color }} />
        </div>

        <div className="flex flex-col flex-1 min-w-0">
          <span
            className="text-sm font-semibold truncate"
            style={{
              color: "var(--color-text-primary)",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            {instance.name}
          </span>
          <div className="flex items-center gap-1.5 mt-0.5">
            <StatusIcon className="size-3" style={{ color: s.color }} />
            <span className="text-xs" style={{ color: s.color }}>
              {s.label}
            </span>
            {instance.phone_number && (
              <>
                <span
                  className="text-xs"
                  style={{ color: "var(--color-surface-border-deep)" }}
                >
                  ·
                </span>
                <span
                  className="text-xs"
                  style={{ color: "var(--color-text-ghost)" }}
                >
                  +{instance.phone_number}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            className="flex items-center justify-center size-7 rounded-md transition-colors"
            style={{
              color: "var(--color-text-ghost)",
              background: "transparent",
            }}
            onClick={() => onRefreshStatus(instance.id)}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--color-text-primary)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--color-text-ghost)")
            }
            title="Atualizar status"
          >
            <RefreshCw className="size-3.5" />
          </button>

          {instance.status !== "connected" && (
            <button
              className="flex items-center h-7 px-2.5 rounded-md text-xs font-medium transition-colors"
              style={{
                border: "1px solid var(--color-surface-border)",
                color: "var(--color-text-muted)",
                background: "transparent",
              }}
              onClick={() => onFetchQrCode(instance.id)}
              disabled={loadingQr}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#7C3AED";
                e.currentTarget.style.color = "#A855F7";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor =
                  "var(--color-surface-border)";
                e.currentTarget.style.color = "var(--color-text-muted)";
              }}
            >
              <QrCode className="size-3.5 mr-1.5" />
              {loadingQr ? "Gerando..." : "QR Code"}
            </button>
          )}

          <button
            className="flex items-center justify-center size-7 rounded-md transition-colors"
            style={{
              color: "var(--color-text-ghost)",
              background: "transparent",
            }}
            onClick={() => onDelete(instance.id)}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#f87171")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--color-text-ghost)")
            }
            title="Remover instância"
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
      </div>

      {/* QR Code inline */}
      {qrcode && (
        <div
          className="mx-4 mb-4 flex flex-col items-center gap-3 rounded-xl p-5"
          style={{
            border: "1px solid var(--color-surface-border)",
            background: "var(--color-surface-base)",
          }}
        >
          <img
            src={qrcode}
            alt="QR Code WhatsApp"
            className="w-36 h-36 rounded-md"
          />
          <p
            className="text-xs text-center"
            style={{ color: "var(--color-text-ghost)" }}
          >
            Abra o WhatsApp → <strong>Dispositivos conectados</strong> →
            Conectar dispositivo
          </p>
          <button
            className="flex items-center h-7 px-3 rounded-md text-xs font-medium transition-opacity hover:opacity-75"
            style={{
              border: "1px solid var(--color-surface-border)",
              color: "var(--color-text-muted)",
              background: "transparent",
            }}
            onClick={() => onFetchQrCode(instance.id)}
          >
            <RefreshCw className="size-3 mr-1.5" /> Atualizar QR Code
          </button>
        </div>
      )}
    </div>
  );
}
