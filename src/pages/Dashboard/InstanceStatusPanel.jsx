import { PanelEmptyState } from "@/components/ui/panelEmptyState";

const STATUS = {
  connected: {
    label: "Conectada",
    color: "var(--color-success)",
    ring: "var(--color-success-ring)",
  },
  disconnected: {
    label: "Desconectada",
    color: "var(--color-danger)",
    ring: "var(--color-danger-ring)",
  },
  pending: {
    label: "Pendente",
    color: "var(--color-warning)",
    ring: "var(--color-warning-ring)",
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
  fontSize: 11.5,
  fontWeight: 600,
  color: "var(--color-brand)",
  background: "var(--color-brand-tint)",
  border: "none",
  borderRadius: 8,
  padding: "6px 10px",
  cursor: "pointer",
};

const STATUS_ORDER = ["connected", "pending", "disconnected"];

function SummaryBar({ instances }) {
  const total = instances.length;
  if (!total) return null;

  const counts = instances.reduce((acc, inst) => {
    const key = STATUS[inst.status] ? inst.status : "pending";
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div
      style={{
        padding: "14px 18px 12px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        borderBottom: "1px solid var(--color-glass-border)",
      }}
    >
      <div
        style={{
          display: "flex",
          height: 6,
          borderRadius: 99,
          overflow: "hidden",
          background: "var(--color-glass-border)",
        }}
      >
        {STATUS_ORDER.map((key) =>
          counts[key] ? (
            <div
              key={key}
              style={{
                width: `${(counts[key] / total) * 100}%`,
                background: STATUS[key].color,
              }}
            />
          ) : null,
        )}
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        {STATUS_ORDER.map((key) =>
          counts[key] ? (
            <div
              key={key}
              style={{ display: "flex", alignItems: "center", gap: 5 }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: STATUS[key].color,
                  flexShrink: 0,
                }}
              />
              <span
                style={{ fontSize: 10.5, color: "var(--color-text-ghost)" }}
              >
                {counts[key]} {STATUS[key].label.toLowerCase()}
              </span>
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
}

export function InstanceStatusPanel({ instances, loading, onManage }) {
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

      {loading ? (
        <div style={{ display: "flex", flexDirection: "column" }}>
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 18px",
                borderBottom:
                  i < 2 ? "1px solid var(--color-glass-border)" : "none",
              }}
            >
              <div
                className="skeleton"
                style={{ width: 32, height: 32, borderRadius: 8 }}
              />
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <div
                  className="skeleton"
                  style={{ width: "60%", height: 11, borderRadius: 4 }}
                />
                <div
                  className="skeleton"
                  style={{ width: "35%", height: 9, borderRadius: 4 }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : instances.length === 0 ? (
        <PanelEmptyState
          iconPath="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
          message="Nenhuma instância encontrada."
        />
      ) : (
        <>
          <SummaryBar instances={instances} />
          {instances.map((inst, i) => {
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
          })}
        </>
      )}
    </div>
  );
}
