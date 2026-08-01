import { useEffect, useState } from "react";
import { toast } from "sonner";
import { productsService } from "@/services/products";

export const MAX_FEATURED_PRODUCTS = 6;

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [togglingId, setTogglingId] = useState(null);
  const [togglingFeaturedId, setTogglingFeaturedId] = useState(null);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(false);
  const [productLimit, setProductLimit] = useState(null);

  async function fetchProducts() {
    setLoading(true);
    setError(false);
    try {
      const { data } = await productsService.list();
      setProducts(data);
    } catch {
      setError(true);
      toast.error("Erro ao carregar produtos");
    } finally {
      setLoading(false);
    }
  }

  async function fetchProductLimit() {
    try {
      const { data } = await productsService.getSelectionStatus();
      setProductLimit(data.limit);
    } catch {
      // silencioso — backend continua como última linha de defesa
    }
  }

  useEffect(() => {
    fetchProducts();
    fetchProductLimit();
  }, []);

  function requestDelete(id) {
    setPendingDeleteId(id);
  }

  function cancelDelete() {
    if (deletingProduct) return;
    setPendingDeleteId(null);
  }

  async function confirmDelete() {
    if (!pendingDeleteId) return;

    setDeletingProduct(true);
    try {
      await productsService.delete(pendingDeleteId);
      toast.success("Produto removido");
      setProducts((prev) => prev.filter((p) => p.id !== pendingDeleteId));
      setPendingDeleteId(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao remover produto");
    } finally {
      setDeletingProduct(false);
    }
  }

  async function handleToggleActive(product, { trialExpired = false } = {}) {
    if (trialExpired && !product.active) {
      toast.error(
        "Seu período de teste expirou. Assine um plano para reativar produtos.",
      );
      return;
    }

    if (!product.active && productLimit !== null) {
      const activeCount = products.filter((p) => p.active).length;
      if (activeCount >= productLimit) {
        toast.error(
          `Você atingiu o limite de ${productLimit} produtos ativos do seu plano. Desative outro produto antes de ativar este.`,
        );
        return;
      }
    }

    setTogglingId(product.id);
    try {
      await productsService.update(product.id, { active: !product.active });
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id !== product.id) return p;
          const active = !p.active;
          return {
            ...p,
            active,
            is_featured: active ? p.is_featured : false,
          };
        }),
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao atualizar produto");
    } finally {
      setTogglingId(null);
    }
  }

  async function handleToggleFeatured(product) {
    setTogglingFeaturedId(product.id);
    try {
      await productsService.update(product.id, {
        is_featured: !product.is_featured,
      });
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id ? { ...p, is_featured: !p.is_featured } : p,
        ),
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao atualizar vitrine");
    } finally {
      setTogglingFeaturedId(null);
    }
  }

  const filteredProducts = products.filter((p) => {
    const term = search.trim().toLowerCase();
    if (!term) return true;
    return (
      p.name?.toLowerCase().includes(term) ||
      p.category?.toLowerCase().includes(term) ||
      p.brand?.toLowerCase().includes(term)
    );
  });

  const featuredCount = products.filter((p) => p.is_featured).length;
  const activeCount = products.filter((p) => p.active).length;

  return {
    products,
    filteredProducts,
    loading,
    error,
    search,
    setSearch,
    togglingId,
    togglingFeaturedId,
    featuredCount,
    activeCount,
    productLimit,
    pendingDeleteId,
    deletingProduct,
    fetchProducts,
    requestDelete,
    cancelDelete,
    confirmDelete,
    handleToggleActive,
    handleToggleFeatured,
  };
}
