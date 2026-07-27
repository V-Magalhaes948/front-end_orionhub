import { memo } from "react";

export const StatCard = memo(function StatCard({
  label,
  value,
  sub,
  subColor,
  iconPath,
  accent,
  accentBg,
  progress,
  pct,
  limit,
}) {
  return (
    <div
      className="card-accent-top panel-flat"
      style={{
        borderRadius: 12,
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          borderRadius: "12px 12px 0 0",
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontSize: 11,
            color: "var(--color-text-dim)",
            fontWeight: 500,
            letterSpacing: "0.2px",
          }}
        >
          {label}
        </span>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 7,
            background: accentBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={iconPath} />
          </svg>
        </div>
      </div>

      <p
        style={{
          fontSize: 26,
          fontWeight: 700,
          color: "var(--color-text-primary)",
          letterSpacing: "-1px",
          lineHeight: 1,
        }}
      >
        {value}
      </p>

      {progress ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          <div
            style={{
              height: 3,
              background: "var(--color-glass-border)",
              borderRadius: 99,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${Math.min(pct, 100)}%`,
                borderRadius: 99,
                background:
                  pct >= 80
                    ? "linear-gradient(90deg, #f59e0b, #f87171)"
                    : "linear-gradient(90deg, #6366f1, #a78bfa)",
              }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 10, color: "var(--color-text-ghost)" }}>
              {pct}% usado
            </span>
            <span style={{ fontSize: 10, color: "var(--color-text-ghost)" }}>
              {limit?.toLocaleString("pt-BR")} limite
            </span>
          </div>
        </div>
      ) : (
        <p style={{ fontSize: 11, color: subColor ?? "var(--color-text-dim)" }}>
          {sub}
        </p>
      )}
    </div>
  );
});
