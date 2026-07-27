import { useEffect, useState } from "react";
import { toast } from "sonner";
import { productsService } from "@/services/products";
import { Package, AlertTriangle, Check, Loader2 } from "lucide-react";

export function ProductSelectionGate({ onResolved }) {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [limit, setLimit] = useState(0);
  const [products, setProducts] = useState([]);
  const [selectedIds, setSelectedIds] = useState(new Set());

  useEffect(() => {
    (async () => {
      try {
        const { data } = await productsService.getSelectionStatus();
        setLimit(data.limit);
        setProducts(data.products);
        // pré-marca os que já estavam ativos, até o limite
        const preselected = data.products
          .filter((p) => p.active)
          .slice(0, data.limit)
          .map((p) => p.id);
        setSelectedIds(new Set(preselected));
      } catch {
        toast.error("Erro ao carregar produtos");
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
          toast.error(`Você só pode manter até ${limit} produtos ativos`);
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
      await productsService.confirmSelection(Array.from(selectedIds));
      toast.success("Seleção confirmada!");
      onResolved();
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao confirmar seleção");
    } finally {
      setSubmitting(false);
    }
  }

  const fieldLabel = {
    fontSize: 11,
    fontWeight: 500,
    color: "var(--color-text-dim)",
    letterSpacing: "0.2px",
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full p-6">
        <Loader2 className="size-5 animate-spin" style={{ color: "#A855F7" }} />
      </div>
    );
  }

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
            Selecione seus produtos ativos
          </p>
          <p
            className="text-xs mt-1"
            style={{ color: "var(--color-text-muted)" }}
          >
            Seu plano atual permite até <strong>{limit}</strong> produtos ativos
            no catálogo. Escolha quais devem continuar visíveis para seus bots.
            O catálogo fica indisponível até você confirmar.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span style={fieldLabel}>
          {selectedIds.size} de {limit} selecionados
        </span>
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
          {products.map((product, i) => {
            const checked = selectedIds.has(product.id);
            return (
              <div
                key={product.id}
                onClick={() => toggle(product.id)}
                className="flex items-center gap-4 px-4 py-3 cursor-pointer"
                style={{
                  borderBottom:
                    i < products.length - 1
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
                  className="flex items-center justify-center size-9 rounded-lg shrink-0 overflow-hidden"
                  style={{ background: "rgba(124,58,237,0.1)" }}
                >
                  <Package className="size-4" style={{ color: "#A855F7" }} />
                </div>

                <div className="flex flex-col flex-1 min-w-0">
                  <span
                    className="text-sm font-medium truncate"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {product.name}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "var(--color-text-ghost)" }}
                  >
                    {[product.brand, product.category]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                </div>

                {product.price != null && (
                  <span className="text-xs" style={{ color: "#4ADE80" }}>
                    R$ {Number(product.price).toFixed(2)}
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
