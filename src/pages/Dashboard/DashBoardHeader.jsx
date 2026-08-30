export function DashboardHeader({
  userName,
  hasInstances,
  onNewInstance,
  onUpgrade,
}) {
  return (
    <div
      style={{
        padding: "24px 28px 20px",
        borderBottom: "1px solid var(--color-glass-border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "var(--color-surface-raised)",
        flexShrink: 0,
      }}
    >
      <div>
        <h1
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "var(--color-text-primary)",
            letterSpacing: "-0.4px",
          }}
        >
          Olá, {userName} 👋
        </h1>
        <p
          style={{
            fontSize: 12,
            color: "var(--color-text-ghost)",
            marginTop: 3,
            textTransform: "capitalize",
          }}
        >
          {new Date().toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </p>
      </div>

      {hasInstances ? (
        <button className="btn btn-primary" onClick={onNewInstance}>
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Nova instância
        </button>
      ) : (
        <button className="btn btn-secondary" onClick={onUpgrade}>
          Fazer upgrade
        </button>
      )}
    </div>
  );
}
