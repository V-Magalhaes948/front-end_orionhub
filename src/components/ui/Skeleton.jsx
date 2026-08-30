export function Skeleton({ width = "100%", height = 14, radius = 6, style }) {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius,
        background:
          "linear-gradient(90deg, var(--color-glass-border) 25%, rgba(255,255,255,0.07) 50%, var(--color-glass-border) 75%)",
        backgroundSize: "200% 100%",
        animation: "skeleton-shimmer 1.5s ease-in-out infinite",
        ...style,
      }}
    />
  );
}
