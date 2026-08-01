import { useEffect, useState } from "react";
import { Plus, AlertTriangle, Star } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { ProductSelectionGate } from "@/components/product/ProductSelectionGate";
import {
  useProducts,
  MAX_FEATURED_PRODUCTS,
} from "@/hooks/products/useProducts";
import { useProductForm } from "@/hooks/products/useProductForm";
import { ProductForm } from "./ProductForm";
import { ProductList } from "./ProductList";
import { ConfirmModal } from "@/components/ui/ConfirmModal";

function isTrialExpired(user) {
  if (!user) return false;
  if (user.plan_status === "expired") return true;
  if (user.plan_expires_at) {
    return new Date(user.plan_expires_at).getTime() < Date.now();
  }
  return false;
}

const primaryBtn = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: 32,
  padding: "0 16px",
  borderRadius: 8,
  fontSize: 12,
  fontWeight: 600,
  cursor: "pointer",
  gap: 6,
  background: "linear-gradient(135deg, #6366F1, #7C3AED)",
  color: "#fff",
  border: "none",
};

export function Products() {
  const { user } = useAuth();
  const [selectionPending, setSelectionPending] = useState(false);
  const trialExpired = isTrialExpired(user);

  const {
    products,
    filteredProducts,
    loading,
    error,
    search,
    setSearch,
    togglingId,
    togglingFeaturedId,
    featuredCount,
    activeCount, // NOVO
    productLimit, // NOVO
    pendingDeleteId,
    deletingProduct,
    fetchProducts,
    requestDelete,
    cancelDelete,
    confirmDelete,
    handleToggleActive,
    handleToggleFeatured,
  } = useProducts();

  const {
    form,
    setForm,
    editing,
    submitting,
    showForm,
    imagePreviews,
    uploadingSlot,
    openCreate,
    openEdit,
    handleImageSelect,
    removeImage,
    cancel,
    addCustomField,
    removeCustomField,
    updateCustomField,
    toggleFeatured,
    submit,
  } = useProductForm({ trialExpired, onSaved: fetchProducts });

  useEffect(() => {
    setSelectionPending(user?.product_selection_pending ?? false);
  }, [user?.product_selection_pending]);

  if (selectionPending) {
    return (
      <ProductSelectionGate
        onResolved={() => {
          setSelectionPending(false);
          fetchProducts();
        }}
      />
    );
  }

  return (
    <div
      className="flex flex-col gap-5 h-full p-6 overflow-y-auto"
      style={{ background: "var(--color-surface-base)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-xl font-bold"
            style={{
              color: "var(--color-text-primary)",
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "-0.4px",
            }}
          >
            Produtos
          </h1>
          <p
            className="text-xs mt-0.5"
            style={{ color: "var(--color-text-ghost)" }}
          >
            Gerencie o catálogo de produtos usado nos seus bots
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-medium rounded-full px-3 py-1"
            style={{
              color: "var(--color-text-muted)",
              background: "var(--color-surface-raised)",
              border: "1px solid var(--color-surface-border)",
            }}
          >
            {loading ? "—" : products.length} produto
            {products.length !== 1 ? "s" : ""}
          </span>
          {!loading && (
            <span
              className="flex items-center gap-1 text-xs font-medium rounded-full px-3 py-1"
              style={{
                color:
                  featuredCount >= MAX_FEATURED_PRODUCTS
                    ? "#FBBF24"
                    : "var(--color-text-muted)",
                background: "var(--color-surface-raised)",
                border: "1px solid var(--color-surface-border)",
              }}
            >
              <Star
                className="size-3"
                fill={
                  featuredCount >= MAX_FEATURED_PRODUCTS ? "#FBBF24" : "none"
                }
              />
              {featuredCount}/{MAX_FEATURED_PRODUCTS} na vitrine
            </span>
          )}
          {!showForm &&
            (trialExpired ? (
              <button
                onClick={() => (window.location.href = "/settings")}
                title="Seu período de teste expirou"
                style={primaryBtn}
              >
                <AlertTriangle className="size-3.5" /> Assinar plano
              </button>
            ) : (
              <button onClick={openCreate} style={primaryBtn}>
                <Plus className="size-3.5" /> Novo produto
              </button>
            ))}
        </div>
      </div>

      {/* Aviso de trial expirado */}
      {trialExpired && (
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-xl"
          style={{
            border: "1px solid rgba(248,113,113,0.25)",
            background: "rgba(248,113,113,0.05)",
          }}
        >
          <AlertTriangle
            size={15}
            style={{ color: "#f87171", flexShrink: 0 }}
          />
          <p
            className="text-xs flex-1"
            style={{ color: "var(--color-text-muted)" }}
          >
            Seu período de teste expirou.{" "}
            <strong style={{ color: "var(--color-text-primary)" }}>
              Assine um plano
            </strong>{" "}
            para criar ou reativar produtos no catálogo.
          </p>
        </div>
      )}

      {/* Formulário */}
      {showForm && (
        <ProductForm
          form={form}
          setForm={setForm}
          editing={editing}
          submitting={submitting}
          trialExpired={trialExpired}
          imagePreviews={imagePreviews}
          uploadingSlot={uploadingSlot}
          featuredCount={featuredCount}
          maxFeatured={MAX_FEATURED_PRODUCTS}
          onImageSelect={handleImageSelect}
          onRemoveImage={removeImage}
          onToggleFeatured={toggleFeatured}
          onAddCustomField={addCustomField}
          onRemoveCustomField={removeCustomField}
          onUpdateCustomField={updateCustomField}
          onCancel={cancel}
          onSubmit={submit}
        />
      )}

      {/* Busca + Lista */}
      <ProductList
        loading={loading}
        error={error}
        products={products}
        filteredProducts={filteredProducts}
        search={search}
        setSearch={setSearch}
        togglingId={togglingId}
        togglingFeaturedId={togglingFeaturedId}
        featuredCount={featuredCount}
        maxFeatured={MAX_FEATURED_PRODUCTS}
        activeCount={activeCount} // NOVO
        productLimit={productLimit} // NOVO
        trialExpired={trialExpired}
        onRetry={fetchProducts}
        onToggleActive={(product) =>
          handleToggleActive(product, { trialExpired })
        }
        onToggleFeatured={handleToggleFeatured}
        onEdit={openEdit}
        onDelete={requestDelete}
        onAddNew={openCreate}
      />

      <ConfirmModal
        open={!!pendingDeleteId}
        title="Remover produto?"
        message="Essa ação não pode ser desfeita. O produto será removido do catálogo e de qualquer fluxo que o utilize."
        confirmLabel="Remover"
        cancelLabel="Cancelar"
        loading={deletingProduct}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}
