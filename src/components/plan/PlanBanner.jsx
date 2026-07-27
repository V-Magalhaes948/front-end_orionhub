import { useAuth } from "@/contexts/AuthContext";
import { AlertTriangle, Clock, Sparkles } from "lucide-react";

function getDaysLeft(expiresAt) {
  if (!expiresAt) return null;
  const diffMs = new Date(expiresAt).getTime() - Date.now();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function PlanBanner() {
  const { user } = useAuth();
  if (!user) return null;

  const daysLeft = getDaysLeft(user.plan_expires_at);

  const expired =
    user.plan_status === "expired" ||
    (user.plan_status === "trialing" && daysLeft !== null && daysLeft <= 0);
  const trialing = user.plan_status === "trialing" && !expired;

  // Plano ativo (pago), esteja com bot ou não: nada a avisar aqui.
  // Só mostramos aviso durante o trial (contando ou vencido).
  if (!expired && !trialing) return null;

  const danger = expired;

  let Icon = Clock;
  let message;

  if (expired) {
    Icon = AlertTriangle;
    message = (
      <>
        <strong style={{ color: "#f87171" }}>
          Seu período de teste expirou.
        </strong>{" "}
        Assine um plano para continuar usando o OrionHub.
      </>
    );
  } else {
    Icon = Clock;
    message = (
      <>
        Você está no período de teste —{" "}
        <strong style={{ color: "#A78BFA" }}>
          {daysLeft} dia{daysLeft !== 1 ? "s" : ""} restante
          {daysLeft !== 1 ? "s" : ""}
        </strong>
        .
      </>
    );
  }

  return (
    <div
      className="flex items-center justify-between gap-4 px-5 py-2.5 shrink-0"
      style={{
        background: danger ? "rgba(248,113,113,0.08)" : "rgba(124,58,237,0.08)",
        borderBottom: `1px solid ${
          danger ? "rgba(248,113,113,0.2)" : "rgba(124,58,237,0.2)"
        }`,
      }}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <Icon
          size={15}
          style={{ color: danger ? "#f87171" : "#A78BFA", flexShrink: 0 }}
        />
        <p
          className="text-xs truncate"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {message}
        </p>
      </div>

      <button
        onClick={() => (window.location.href = "/settings")}
        className="flex items-center gap-1.5 shrink-0 rounded-md px-3 h-7 text-xs font-semibold transition-opacity hover:opacity-85"
        style={{
          background: danger
            ? "linear-gradient(135deg, #ef4444, #f87171)"
            : "linear-gradient(135deg, #6366F1, #7C3AED)",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        <Sparkles size={12} />
        Assinar plano
      </button>
    </div>
  );
}
