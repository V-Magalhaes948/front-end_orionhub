import { useEffect, useState } from "react";
import { toast } from "sonner";
import { instancesService } from "@/services/instances";
import { Smartphone, AlertTriangle, Check, Loader2 } from "lucide-react";

export function InstanceSelectionGate({ onResolved }) {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [limit, setLimit] = useState(0);
  const [instances, setInstances] = useState([]);
  const [selectedIds, setSelectedIds] = useState(new Set());

  useEffect(() => {
    (async () => {
      try {
        const { data } = await instancesService.getSelectionStatus();
        setLimit(data.limit);
        setInstances(data.instances);
        const preselected = data.instances
          .slice(0, data.limit)
          .map((i) => i.id);
        setSelectedIds(new Set(preselected));
      } catch {
        toast.error("Erro ao carregar instâncias");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  function toggle(id) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (next.size >= limit) {
          toast.error(`Você só pode manter até ${limit} instâncias ativas`);
          return prev;
        }
        next.add(id);
      }
      return next;
    });
  }

  async function handleConfirm() {
    setSubmitting(true);
    try {
      await instancesService.confirmSelection(Array.from(selectedIds));
      toast.success("Seleção confirmada!");
      onResolved();
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao confirmar seleção");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full p-6">
        <Loader2 className="size-5 animate-spin" style={{ color: "#A855F7" }} />
      </div>
    );
  }

  const toRemoveCount = instances.length - selectedIds.size;

  return (
    <div
      className="flex flex-col gap-5 h-full p-6 overflow-y-auto"
      style={{ background: "var(--color-surface-base)" }}
    >
      <div
        className="flex items-start gap-3 px-4 py-3 rounded-xl"
        style={{
          border: "1px solid rgba(248,113,113,0.25)",
          background: "rgba(248,113,113,0.05)",
        }}
      >
        <AlertTriangle
          size={15}
          style={{ color: "#f87171", flexShrink: 0, marginTop: 2 }}
        />
        <div>
          <p
            className="text-sm font-semibold"
            style={{
              color: "var(--color-text-primary)",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            Selecione suas instâncias ativas
          </p>
          <p
            className="text-xs mt-1"
            style={{ color: "var(--color-text-muted)" }}
          >
            Seu plano atual permite até <strong>{limit}</strong> instâncias.{" "}
            <strong style={{ color: "#f87171" }}>
              As instâncias não selecionadas serão removidas permanentemente,
              junto com seus bots, fluxos de atendimento e histórico de
              conversas. Essa ação não pode ser desfeita.
            </strong>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span
          style={{
            fontSize: 11,
            fontWeight: 500,
            color: "var(--color-text-dim)",
          }}
        >
          {selectedIds.size} de {limit} selecionadas
        </span>
        {toRemoveCount > 0 && (
          <span style={{ fontSize: 11, fontWeight: 600, color: "#f87171" }}>
            {toRemoveCount} serão removidas
          </span>
        )}
      </div>

      <div
        className="flex flex-col flex-1 overflow-hidden"
        style={{
          borderRadius: 12,
          border: "1px solid var(--color-surface-border)",
          background: "var(--color-surface-raised)",
        }}
      >
        <div className="flex-1 overflow-y-auto">
          {instances.map((instance, i) => {
            const checked = selectedIds.has(instance.id);
            return (
              <div
                key={instance.id}
                onClick={() => toggle(instance.id)}
                className="flex items-center gap-4 px-4 py-3 cursor-pointer"
                style={{
                  borderBottom:
                    i < instances.length - 1
                      ? "1px solid var(--color-surface-border)"
                      : "none",
                  background: checked ? "rgba(124,58,237,0.06)" : "transparent",
                }}
              >
                <div
                  className="flex items-center justify-center size-5 rounded shrink-0"
                  style={{
                    border: checked
                      ? "none"
                      : "1px solid var(--color-surface-border)",
                    background: checked ? "#7C3AED" : "transparent",
                  }}
                >
                  {checked && (
                    <Check className="size-3.5" style={{ color: "#fff" }} />
                  )}
                </div>

                <div
                  className="flex items-center justify-center size-9 rounded-lg shrink-0"
                  style={{ background: "rgba(124,58,237,0.1)" }}
                >
                  <Smartphone className="size-4" style={{ color: "#A855F7" }} />
                </div>

                <div className="flex flex-col flex-1 min-w-0">
                  <span
                    className="text-sm font-medium truncate"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {instance.name ||
                      instance.phone_number ||
                      "Instância sem nome"}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "var(--color-text-ghost)" }}
                  >
                    {instance.phone_number || "Não conectado"} ·{" "}
                    {instance.status}
                  </span>
                </div>

                {!checked && (
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 600,
                      color: "#f87171",
                    }}
                  >
                    Será removida
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleConfirm}
          disabled={submitting}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 36,
            padding: "0 20px",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 600,
            cursor: submitting ? "not-allowed" : "pointer",
            opacity: submitting ? 0.7 : 1,
            background: "linear-gradient(135deg, #6366F1, #7C3AED)",
            color: "#fff",
            border: "none",
          }}
        >
          {submitting ? "Confirmando..." : "Confirmar seleção"}
        </button>
      </div>
    </div>
  );
}
