import {
  Package,
  Pencil,
  Search,
  Star,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Loader2,
  Plus,
  Layers,
} from "lucide-react";
import { RemoteImage } from "@/components/product/RemoteImage";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";

function ProductSkeleton() {
  return (
    <div
      className="flex items-center gap-4 px-4 py-4 animate-pulse"
      style={{ borderBottom: "1px solid var(--color-surface-border)" }}
    >
      <div
        className="size-10 rounded-xl shrink-0"
        style={{ background: "var(--color-surface-border)" }}
      />
      <div className="flex flex-col gap-2 flex-1">
        <div
          className="h-3 w-1/3 rounded-full"
          style={{ background: "var(--color-surface-border)" }}
        />
        <div
          className="h-2.5 w-1/4 rounded-full"
          style={{ background: "var(--color-surface-border)" }}
        />
      </div>
    </div>
  );
}

function ProductRow({
  product,
  isLast,
  togglingId,
  togglingFeaturedId,
  featuredCount,
  maxFeatured,
  activeCount,
  productLimit,
  trialExpired,
  onToggleActive,
  onToggleFeatured,
  onEdit,
  onDelete,
}) {
  const featuredDisabled =
    !product.active || (featuredCount >= maxFeatured && !product.is_featured);

  const activateDisabled =
    !product.active && productLimit !== null && activeCount >= productLimit;

  return (
    <div
      className="flex items-center gap-4 px-4 py-4"
      style={{
        borderBottom: isLast ? "none" : "1px solid var(--color-surface-border)",
        opacity: product.active ? 1 : 0.55,
      }}
    >
      <div
        className="flex size-10 items-center justify-center rounded-xl shrink-0 overflow-hidden"
        style={{ background: "rgba(124,58,237,0.1)" }}
      >
        {product.image_vitrine_url ? (
          <RemoteImage
            src={product.image_vitrine_url}
            alt={product.name}
            className="size-full object-cover"
            fallback={
              <Package className="size-4" style={{ color: "#A855F7" }} />
            }
          />
        ) : (
          <Package className="size-4" style={{ color: "#A855F7" }} />
        )}
      </div>

      <div className="flex flex-col flex-1 min-w-0">
        <span
          className="text-sm font-semibold truncate"
          style={{
            color: "var(--color-text-primary)",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          {product.name}
        </span>
        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
          {product.pricing_mode === "measured" ? (
            <>
              {product.price_per_unit != null && (
                <span className="text-xs" style={{ color: "#4ADE80" }}>
                  R$ {Number(product.price_per_unit).toFixed(2)}/
                  {product.unit_label}
                </span>
              )}
              {product.min_sale_quantity != null && (
                <span
                  className="text-xs"
                  style={{ color: "var(--color-text-ghost)" }}
                >
                  mín. {product.min_sale_quantity} {product.unit_label}
                </span>
              )}
              {product.stock_quantity != null && (
                <span
                  className="text-xs"
                  style={{ color: "var(--color-text-ghost)" }}
                >
                  estoque: {product.stock_quantity} {product.unit_label}
                </span>
              )}
            </>
          ) : (
            product.price != null && (
              <span className="text-xs" style={{ color: "#4ADE80" }}>
                R$ {Number(product.price).toFixed(2)}
              </span>
            )
          )}
          {product.brand && (
            <>
              <span
                className="text-xs"
                style={{ color: "var(--color-surface-border-deep)" }}
              >
                ·
              </span>
              <span
                className="text-xs"
                style={{ color: "var(--color-text-ghost)" }}
              >
                {product.brand}
              </span>
            </>
          )}
          {product.category && (
            <>
              <span
                className="text-xs"
                style={{ color: "var(--color-surface-border-deep)" }}
              >
                ·
              </span>
              <span
                className="text-xs"
                style={{ color: "var(--color-text-ghost)" }}
              >
                {product.category}
              </span>
            </>
          )}
          {product.metadata &&
            Object.entries(product.metadata)
              .slice(0, 2)
              .map(([key, value]) => (
                <span key={key} className="flex items-center gap-1">
                  <span
                    className="text-xs"
                    style={{ color: "var(--color-surface-border-deep)" }}
                  >
                    ·
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "var(--color-text-ghost)" }}
                  >
                    {key}: {value}
                  </span>
                </span>
              ))}
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        {/* Botão de VITRINE (estrela) */}
        <button
          onClick={() => onToggleFeatured(product)}
          disabled={togglingFeaturedId === product.id || featuredDisabled}
          title={
            !product.active
              ? "Ative o produto para colocar na vitrine"
              : featuredDisabled
                ? `Você já tem ${maxFeatured} produtos na vitrine`
                : product.is_featured
                  ? "Remover da vitrine"
                  : "Marcar para a vitrine"
          }
          className="flex items-center justify-center size-8 rounded-lg transition-colors"
          style={{
            border: "none",
            background: "transparent",
            color: product.is_featured ? "#FBBF24" : "var(--color-text-ghost)",
            cursor: featuredDisabled ? "not-allowed" : "pointer",
            opacity: featuredDisabled ? 0.5 : 1,
          }}
        >
          {togglingFeaturedId === product.id ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Star
              className="size-3.5"
              fill={product.is_featured ? "#FBBF24" : "none"}
            />
          )}
        </button>

        {/* Botão de ATIVO/INATIVO */}
        <button
          onClick={() => onToggleActive(product)}
          disabled={
            togglingId === product.id ||
            (trialExpired && !product.active) ||
            activateDisabled
          }
          title={
            trialExpired && !product.active
              ? "Assine um plano para reativar"
              : activateDisabled
                ? `Limite de ${productLimit} produtos ativos do seu plano atingido`
                : product.active
                  ? "Desativar produto"
                  : "Ativar produto"
          }
          className="flex items-center justify-center size-8 rounded-lg transition-colors"
          style={{
            border: "none",
            background: "transparent",
            color: product.active ? "#4ADE80" : "var(--color-text-ghost)",
            cursor:
              (trialExpired && !product.active) || activateDisabled
                ? "not-allowed"
                : "pointer",
            opacity:
              (trialExpired && !product.active) || activateDisabled ? 0.5 : 1,
          }}
        >
          {togglingId === product.id ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : product.active ? (
            <ToggleRight className="size-4" />
          ) : (
            <ToggleLeft className="size-4" />
          )}
        </button>

        <button
          onClick={() => onEdit(product)}
          title="Editar produto"
          className="flex items-center justify-center size-8 rounded-lg transition-colors"
          style={{
            border: "none",
            background: "transparent",
            color: "var(--color-text-ghost)",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "#A855F7";
            e.currentTarget.style.background = "rgba(124,58,237,0.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--color-text-ghost)";
            e.currentTarget.style.background = "transparent";
          }}
        >
          <Pencil className="size-3.5" />
        </button>
        <button
          onClick={() => onDelete(product.id)}
          title="Remover produto"
          className="flex items-center justify-center size-8 rounded-lg transition-colors"
          style={{
            border: "none",
            background: "transparent",
            color: "var(--color-text-ghost)",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#f87171")}
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--color-text-ghost)")
          }
        >
          <Trash2 className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

export function ProductList({
  loading,
  error,
  products,
  filteredProducts,
  search,
  setSearch,
  togglingId,
  togglingFeaturedId,
  featuredCount,
  maxFeatured,
  activeCount,
  productLimit,
  trialExpired,
  onRetry,
  onToggleActive,
  onToggleFeatured,
  onEdit,
  onDelete,
  onAddNew,
}) {
  const inputStyle = {
    height: 36,
    width: "100%",
    borderRadius: 8,
    padding: "0 12px",
    fontSize: 13,
    border: "1px solid var(--color-surface-border)",
    background: "var(--color-surface-base)",
    color: "var(--color-text-primary)",
    outline: "none",
    transition: "border-color 0.15s",
  };

  const limitReached = productLimit !== null && activeCount >= productLimit;

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        {!loading && products.length > 0 && (
          <div className="relative flex-1" style={{ maxWidth: 320 }}>
            <Search
              className="size-3.5 absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: "var(--color-text-ghost)" }}
            />
            <input
              placeholder="Buscar por nome e categoria..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ ...inputStyle, paddingLeft: 32 }}
              onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
              onBlur={(e) =>
                (e.target.style.borderColor = "var(--color-surface-border)")
              }
            />
          </div>
        )}

        {!loading && products.length > 0 && productLimit !== null && (
          <span
            className="flex items-center gap-1.5 text-xs font-medium rounded-full px-3 py-1 shrink-0"
            title={
              limitReached
                ? "Você atingiu o limite de produtos ativos do seu plano"
                : undefined
            }
            style={{
              color: limitReached ? "#f87171" : "var(--color-text-muted)",
              background: limitReached
                ? "rgba(248,113,113,0.08)"
                : "var(--color-surface-raised)",
              border: `1px solid ${
                limitReached
                  ? "rgba(248,113,113,0.25)"
                  : "var(--color-surface-border)"
              }`,
            }}
          >
            <Layers className="size-3" />
            {activeCount}/{productLimit} produtos ativos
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
          {loading ? (
            <div className="flex flex-col">
              {[1, 2, 3].map((i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="p-6">
              <ErrorState onRetry={onRetry} />
            </div>
          ) : products.length === 0 ? (
            <div className="p-6">
              <EmptyState
                icon={Package}
                title="Nenhum produto cadastrado"
                description={
                  trialExpired
                    ? "Assine um plano para adicionar produtos ao seu catálogo."
                    : "Adicione produtos ao seu catálogo para usá-los nos fluxos de atendimento dos seus bots."
                }
                action={
                  !trialExpired && (
                    <button
                      onClick={onAddNew}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        height: 32,
                        padding: "0 16px",
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 600,
                        gap: 6,
                        cursor: "pointer",
                        background: "linear-gradient(135deg, #6366F1, #7C3AED)",
                        color: "#fff",
                        border: "none",
                      }}
                    >
                      <Plus className="size-3.5" /> Adicionar produto
                    </button>
                  )
                }
              />
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="p-6 text-center">
              <span
                className="text-xs"
                style={{ color: "var(--color-text-ghost)" }}
              >
                Nenhum produto encontrado para "{search}"
              </span>
            </div>
          ) : (
            <div className="flex flex-col">
              {filteredProducts.map((product, i) => (
                <ProductRow
                  key={product.id}
                  product={product}
                  isLast={i === filteredProducts.length - 1}
                  togglingId={togglingId}
                  togglingFeaturedId={togglingFeaturedId}
                  featuredCount={featuredCount}
                  maxFeatured={maxFeatured}
                  activeCount={activeCount}
                  productLimit={productLimit}
                  trialExpired={trialExpired}
                  onToggleActive={onToggleActive}
                  onToggleFeatured={onToggleFeatured}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
