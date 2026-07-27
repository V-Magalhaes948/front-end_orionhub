import { WifiOff } from "lucide-react";

export function DisconnectedAlert({ disconnected, onReconnect }) {
  return (
    <div
      role="alert"
      style={{
        margin: "0 28px",
        padding: "11px 16px",
        background: "rgba(248,113,113,0.1)",
        border: "1px solid rgba(248,113,113,0.16)",
        borderRadius: 10,
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      <WifiOff size={14} style={{ color: "#f87171", flexShrink: 0 }} />
      <p style={{ fontSize: 12, color: "#f87171", flex: 1 }}>
        {disconnected.length === 1 ? (
          <>
            <strong>{disconnected[0].name}</strong> está desconectada.
          </>
        ) : (
          <>{disconnected.length} instâncias desconectadas.</>
        )}{" "}
        Reconecte para retomar os atendimentos.
      </p>
      <button
        className="btn btn-ghost btn-sm"
        onClick={onReconnect}
        style={{ color: "#f87171" }}
      >
        Reconectar
      </button>
    </div>
  );
}
