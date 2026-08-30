import { PanelEmptyState } from "@/components/ui/panelEmptyState";
import { avatarColor } from "@/lib/avatarColors";
import { Skeleton } from "@/components/ui/Skeleton";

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

export function RecentConversationsPanel({
  conversations,
  loading,
  onOpenConversation,
  onViewAll,
}) {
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
          Conversas recentes
        </span>
        {conversations.length > 5 && (
          <button onClick={onViewAll} style={linkBtnStyle}>
            Ver todas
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
        )}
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
              <Skeleton width={32} height={32} radius={8} />
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <Skeleton width="60%" height={11} />
                <Skeleton width="35%" height={9} />
              </div>
            </div>
          ))}
        </div>
      ) : conversations.length === 0 ? (
        <PanelEmptyState
          iconPath="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          message="Nenhuma conversa aberta."
        />
      ) : (
        conversations.slice(0, 5).map((conv, i) => {
          const label = conv.contact_name || conv.contact_phone;
          const { bg, color } = avatarColor(label);
          return (
            <div
              key={conv.id}
              className="glass-row"
              onClick={() => onOpenConversation(conv.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 18px",
                borderBottom:
                  i < 4 ? "1px solid var(--color-glass-border)" : "none",
                cursor: "pointer",
                transition: "background 0.12s",
                position: "relative",
                zIndex: 1,
                background: "transparent",
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: bg,
                  border: `1px solid ${color}33`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 700,
                  color,
                  flexShrink: 0,
                }}
              >
                {label?.[0]?.toUpperCase()}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p
                  style={{
                    fontSize: 12.5,
                    fontWeight: 500,
                    color: "var(--color-text-secondary)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {label}
                </p>
                <p
                  style={{
                    fontSize: 11,
                    color: "var(--color-text-ghost)",
                    marginTop: 1,
                  }}
                >
                  {conv.contact_phone}
                </p>
              </div>
              <span
                className="badge badge-success"
                style={{ display: "inline-flex", alignItems: "center", gap: 5 }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: "currentColor",
                  }}
                />
                aberta
              </span>
            </div>
          );
        })
      )}
    </div>
  );
}
