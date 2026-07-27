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

  useEffect(() => {
    fetchProducts();
  }, []);

  async function handleDelete(id) {
    if (
      !window.confirm("Remover este produto? Essa ação não pode ser desfeita.")
    ) {
      return;
    }
    try {
      await productsService.delete(id);
      toast.success("Produto removido");
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao remover produto");
    }
  }

  // Reativar um produto passa pela mesma rota de update protegida por
  // requireActivePlan — desativar continua liberado mesmo com trial vencido.
  async function handleToggleActive(product, { trialExpired = false } = {}) {
    if (trialExpired && !product.active) {
      toast.error(
        "Seu período de teste expirou. Assine um plano para reativar produtos.",
      );
      return;
    }

    setTogglingId(product.id);
    try {
      await productsService.update(product.id, { active: !product.active });
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id !== product.id) return p;
          const active = !p.active;
          // Espelha a regra do backend: desativar remove da vitrine
          // automaticamente. Sem isso a estrela ficaria "ligada" na UI
          // até o próximo fetchProducts.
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

  // Toggle rápido direto na lista — sem passar pelo form. O limite de
  // MAX_FEATURED_PRODUCTS é validado no backend; aqui só refletimos o
  // erro (400 com mensagem pronta) via toast e não mexemos no estado local
  // se a chamada falhar, pra lista não ficar dessincronizada do servidor.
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
    fetchProducts,
    handleDelete,
    handleToggleActive,
    handleToggleFeatured,
  };
}
