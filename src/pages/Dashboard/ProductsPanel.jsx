import { PanelEmptyState } from "@/components/ui/panelEmptyState";

const panelHeaderStyle = {
  padding: "16px 18px",
  borderBottom: "1px solid var(--color-glass-border)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};

const linkBtnStyle = {
  display: "flex",
  alignItems: "center",
  gap: 4,
  fontSize: 11.5,
  fontWeight: 600,
  color: "var(--color-brand)",
  background: "var(--color-brand-tint)",
  border: "none",
  borderRadius: 8,
  padding: "6px 10px",
  cursor: "pointer",
};

function formatPrice(prod) {
  return prod.pricing_mode === "measured"
    ? `${Number(prod.price_per_unit).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}/${prod.unit_label}`
    : Number(prod.price).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
}

export function ProductsPanel({ products, loading, onViewAll, onOpenProduct }) {
  return (
    <div className="table-glass-wrap">
      <div style={panelHeaderStyle}>
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: "var(--color-text-secondary)",
          }}
        >
          Produtos recentes
        </span>
        <button onClick={onViewAll} style={linkBtnStyle}>
          Ver todos
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {loading ? (
        <div style={{ display: "flex", flexDirection: "column" }}>
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 16px",
                borderBottom:
                  i < 2 ? "1px solid var(--color-glass-border)" : "none",
              }}
            >
              <div
                className="skeleton"
                style={{ width: 32, height: 32, borderRadius: 8 }}
              />
              <div
                className="skeleton"
                style={{ width: "40%", height: 11, borderRadius: 4 }}
              />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <PanelEmptyState
          iconPath="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          message="Nenhum produto cadastrado."
        />
      ) : (
        <table className="table-glass table-zebra">
          <thead>
            <tr>
              <th>Produto</th>
              <th>Modo</th>
              <th style={{ textAlign: "right" }}>Preço</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod) => (
              <tr
                key={prod.id}
                onClick={() => onOpenProduct(prod)}
                style={{ cursor: "pointer" }}
              >
                <td>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 6,
                        overflow: "hidden",
                        background: "var(--color-brand-tint)",
                        border: "1px solid var(--color-glass-border)",
                        flexShrink: 0,
                      }}
                    >
                      {prod.image_vitrine_url ? (
                        <img
                          src={prod.image_vitrine_url}
                          alt={prod.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: "100%",
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 11,
                            fontWeight: 700,
                            color: "var(--color-brand)",
                          }}
                        >
                          {prod.name?.[0]?.toUpperCase()}
                        </div>
                      )}
                    </div>
                    <span
                      style={{
                        fontWeight: 500,
                        color: "var(--color-text-secondary)",
                      }}
                    >
                      {prod.name}
                    </span>
                  </div>
                </td>
                <td>
                  <span className="badge badge-neutral">
                    {prod.pricing_mode === "measured" ? "Por unidade" : "Fixo"}
                  </span>
                </td>
                <td
                  className="font-mono"
                  style={{
                    textAlign: "right",
                    fontWeight: 600,
                    color: "var(--color-text-primary)",
                  }}
                >
                  {formatPrice(prod)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
