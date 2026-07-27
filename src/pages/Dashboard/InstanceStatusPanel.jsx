import { PanelEmptyState } from "@/components/ui/panelEmptyState";

const STATUS = {
  connected: {
    label: "Conectada",
    color: "#22c55e",
    ring: "rgba(34,197,94,0.12)",
  },
  disconnected: {
    label: "Desconectada",
    color: "#f87171",
    ring: "rgba(248,113,113,0.12)",
  },
  pending: {
    label: "Pendente",
    color: "#fbbf24",
    ring: "rgba(251,191,36,0.12)",
  },
};

const panelStyle = {
  borderRadius: 12,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  position: "relative",
};

const panelHeaderStyle = {
  padding: "16px 18px",
  borderBottom: "1px solid var(--color-glass-border)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  position: "relative",
  zIndex: 1,
};

const linkBtnStyle = {
  display: "flex",
  alignItems: "center",
  gap: 4,
  fontSize: 11,
  color: "#7C3AED",
  background: "none",
  border: "none",
  cursor: "pointer",
  fontWeight: 500,
};

export function InstanceStatusPanel({ instances, onManage }) {
  return (
    <div className="glass-panel" style={panelStyle}>
      <div style={panelHeaderStyle}>
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: "var(--color-text-secondary)",
          }}
        >
          Status das instâncias
        </span>
        <button onClick={onManage} style={linkBtnStyle}>
          Gerenciar
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {instances.length === 0 ? (
        <PanelEmptyState
          iconPath="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
          message="Nenhuma instância criada."
        />
      ) : (
        instances.map((inst, i) => {
          const s = STATUS[inst.status] ?? STATUS.pending;
          return (
            <div
              key={inst.id}
              className="glass-row"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 18px",
                borderBottom:
                  i < instances.length - 1
                    ? "1px solid var(--color-glass-border)"
                    : "none",
                position: "relative",
                zIndex: 1,
                background: "transparent",
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: s.color,
                  boxShadow: `0 0 0 3px ${s.ring}`,
                  flexShrink: 0,
                  animation:
                    inst.status === "connected"
                      ? "pulse-green 2.5s ease-in-out infinite"
                      : "none",
                }}
              />
              <span
                style={{
                  flex: 1,
                  fontSize: 12.5,
                  color: "var(--color-text-muted)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {inst.name}
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  color: s.color,
                  flexShrink: 0,
                }}
              >
                {s.label}
              </span>
            </div>
          );
        })
      )}
    </div>
  );
}
