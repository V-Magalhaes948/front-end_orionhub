const AVATAR_PALETTE = [
  { bg: "rgba(124,58,237,0.12)", color: "#a78bfa" }, // roxo
  { bg: "rgba(59,130,246,0.12)", color: "#60a5fa" }, // azul
  { bg: "rgba(236,72,153,0.12)", color: "#f472b6" }, // rosa
  { bg: "rgba(245,158,11,0.12)", color: "#fbbf24" }, // âmbar
  { bg: "rgba(16,185,129,0.12)", color: "#34d399" }, // verde
];

export function avatarColor(seed = "") {
  const code = seed.charCodeAt(0) || 0;
  return AVATAR_PALETTE[code % AVATAR_PALETTE.length];
}
