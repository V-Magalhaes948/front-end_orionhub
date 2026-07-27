import { AlertTriangle, Plus, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CreateInstanceBar({
  trialExpired,
  name,
  onChangeName,
  onCreate,
  creating,
}) {
  if (trialExpired) {
    return (
      <div
        className="flex items-center gap-3 px-4 py-3"
        style={{
          borderBottom: "1px solid var(--color-surface-border)",
          background: "rgba(248,113,113,0.04)",
        }}
      >
        <AlertTriangle size={15} style={{ color: "#f87171", flexShrink: 0 }} />
        <p
          className="text-xs flex-1"
          style={{ color: "var(--color-text-muted)" }}
        >
          Seu período de teste expirou.{" "}
          <strong style={{ color: "var(--color-text-primary)" }}>
            Assine um plano
          </strong>{" "}
          para criar novas instâncias.
        </p>
        <Button
          size="sm"
          onClick={() => (window.location.href = "/settings")}
          className="h-8 px-3 text-xs shrink-0"
          style={{
            background: "linear-gradient(135deg, #6366F1, #7C3AED)",
            border: "none",
            color: "#fff",
          }}
        >
          Assinar plano
        </Button>
      </div>
    );
  }

  return (
    <div
      className="flex items-center gap-3 px-4 py-3"
      style={{ borderBottom: "1px solid var(--color-surface-border)" }}
    >
      <div
        className="flex items-center gap-2 flex-1 rounded-lg px-3 h-9"
        style={{
          border: "1px solid var(--color-surface-border)",
          background: "var(--color-surface-base)",
        }}
      >
        <Smartphone
          className="size-3.5 shrink-0"
          style={{ color: "var(--color-text-ghost)" }}
        />
        <input
          placeholder="Nome da nova instância..."
          value={name}
          onChange={(e) => onChangeName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onCreate()}
          style={{
            flex: 1,
            background: "transparent",
            fontSize: 13,
            outline: "none",
            border: "none",
            color: "var(--color-text-primary)",
            minWidth: 0,
          }}
        />
      </div>
      <Button
        size="sm"
        onClick={onCreate}
        disabled={creating || !name.trim()}
        className="h-9 px-3 text-xs shrink-0"
        style={{
          background: "linear-gradient(135deg, #6366F1, #7C3AED)",
          border: "none",
          color: "#fff",
        }}
      >
        <Plus className="size-3.5 mr-1.5" />
        {creating ? "Criando..." : "Criar"}
      </Button>
    </div>
  );
}
