export function PanelEmptyState({ iconPath, message }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        padding: 40,
        color: "var(--color-surface-border-deep)",
      }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d={iconPath} />
      </svg>
      <p style={{ fontSize: 12, color: "var(--color-text-ghost)" }}>
        {message}
      </p>
    </div>
  );
}
