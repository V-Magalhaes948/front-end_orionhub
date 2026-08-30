import { memo } from "react";

const cardBase = {
  borderRadius: 14,
  padding: 18,
  display: "flex",
  flexDirection: "column",
  gap: 14,
  position: "relative",
  overflow: "hidden",
};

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
  featured = false,
}) {
  return (
    <div
      className={featured ? undefined : "card-accent-top panel-flat"}
      style={{
        ...cardBase,
        background: featured
          ? "linear-gradient(135deg, #7C3AED 0%, #4C1D95 100%)"
          : undefined,
        boxShadow: featured
          ? "0 8px 24px -8px rgba(124,58,237,0.5)"
          : undefined,
      }}
    >
      {featured && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: -30,
            right: -30,
            width: 140,
            height: 140,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.12)",
          }}
        />
      )}

      {!featured && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            borderRadius: "14px 14px 0 0",
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          }}
        />
      )}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          zIndex: 1,
        }}
      >
        <span
          style={{
            fontSize: 11,
            color: featured
              ? "rgba(255,255,255,0.75)"
              : "var(--color-text-dim)",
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
            background: featured ? "rgba(255,255,255,0.16)" : accentBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={featured ? "#fff" : accent}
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
          fontSize: featured ? 30 : 26,
          fontWeight: 700,
          color: featured ? "#fff" : "var(--color-text-primary)",
          letterSpacing: "-1px",
          lineHeight: 1,
          position: "relative",
          zIndex: 1,
        }}
      >
        {value}
      </p>

      {progress ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 5,
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              height: 4,
              background: featured
                ? "rgba(255,255,255,0.2)"
                : "var(--color-glass-border)",
              borderRadius: 99,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${Math.min(pct, 100)}%`,
                borderRadius: 99,
                background: featured
                  ? "#fff"
                  : pct >= 80
                    ? "linear-gradient(90deg, #f59e0b, #f87171)"
                    : "linear-gradient(90deg, #6366f1, #a78bfa)",
              }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span
              style={{
                fontSize: 10,
                color: featured
                  ? "rgba(255,255,255,0.7)"
                  : "var(--color-text-ghost)",
              }}
            >
              {pct}% usado
            </span>
            <span
              style={{
                fontSize: 10,
                color: featured
                  ? "rgba(255,255,255,0.7)"
                  : "var(--color-text-ghost)",
              }}
            >
              {limit?.toLocaleString("pt-BR")} limite
            </span>
          </div>
        </div>
      ) : (
        <p
          style={{
            fontSize: 11,
            color: featured
              ? "rgba(255,255,255,0.8)"
              : (subColor ?? "var(--color-text-dim)"),
            position: "relative",
            zIndex: 1,
          }}
        >
          {sub}
        </p>
      )}
    </div>
  );
});
