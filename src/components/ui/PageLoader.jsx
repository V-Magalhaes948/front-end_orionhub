export function PageLoader() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "var(--color-canvas)" }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            border: "2.5px solid var(--color-glass-border)",
            borderTopColor: "var(--color-brand)",
            animation: "spin 0.7s linear infinite",
          }}
        />

        <span
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: "var(--color-text-primary)",
            letterSpacing: "-0.01em",
          }}
        >
          Orion<span style={{ color: "var(--color-brand)" }}>Hub</span>
          <span style={{ color: "var(--color-text-ghost)", fontWeight: 500 }}>
            .Space
          </span>
        </span>
      </div>
    </div>
  );
}
