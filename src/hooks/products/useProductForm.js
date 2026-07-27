import { useState } from "react";
import { toast } from "sonner";
import { productsService, uploadProductImage } from "@/services/products";

export const UNIT_OPTIONS = [
  { value: "ml", label: "ml" },
  { value: "kg", label: "kg" },
  { value: "cm", label: "cm" },
  { value: "m", label: "m" },
  { value: "un", label: "un" },
];

const EMPTY_FORM = {
  name: "",
  description: "",
  category: "",
  brand: "",
  pricing_mode: "unit", // 'unit' | 'measured'
  unit_label: "un",
  price: "",
  price_per_unit: "",
  stock_quantity: "",
  min_sale_quantity: "",
  image_catalog_url: "",
  image_vitrine_url: "",
  active: true,
  is_featured: false,
  customFields: [],
};

function productToForm(product) {
  return {
    name: product.name ?? "",
    description: product.description ?? "",
    category: product.category ?? "",
    brand: product.brand ?? "",
    pricing_mode: product.pricing_mode ?? "unit",
    unit_label: product.unit_label ?? "un",
    price: product.price ?? "",
    price_per_unit: product.price_per_unit ?? "",
    stock_quantity: product.stock_quantity ?? "",
    min_sale_quantity: product.min_sale_quantity ?? "",
    image_catalog_url: product.image_catalog_url ?? "",
    image_vitrine_url: product.image_vitrine_url ?? "",
    active: product.active ?? true,
    is_featured: product.is_featured ?? false,
    customFields: product.metadata
      ? Object.entries(product.metadata).map(([key, value]) => ({
          key,
          value,
        }))
      : [],
  };
}

function validateForm(form) {
  if (!form.name.trim()) return "Digite o nome do produto";

  if (form.pricing_mode === "unit") {
    if (form.price && isNaN(Number(form.price))) return "Preço inválido";
    return null;
  }

  // pricing_mode === "measured"
  if (!form.price_per_unit || isNaN(Number(form.price_per_unit))) {
    return `Informe o preço por ${form.unit_label}`;
  }
  if (form.stock_quantity && isNaN(Number(form.stock_quantity))) {
    return "Estoque disponível inválido";
  }
  if (form.min_sale_quantity && isNaN(Number(form.min_sale_quantity))) {
    return "Venda mínima inválida";
  }
  if (
    form.min_sale_quantity &&
    form.stock_quantity &&
    Number(form.min_sale_quantity) > Number(form.stock_quantity)
  ) {
    return "Venda mínima não pode ser maior que o estoque disponível";
  }

  const invalidField = form.customFields.find(
    (f) => f.value.trim() && !f.key.trim(),
  );
  if (invalidField) return "Preencha o nome de todos os campos customizados";

  return null;
}

function buildPayload(form) {
  const metadata = form.customFields.reduce((acc, f) => {
    if (f.key.trim()) acc[f.key.trim()] = f.value;
    return acc;
  }, {});

  const { customFields, ...rest } = form;
  return {
    ...rest,
    price:
      form.pricing_mode === "unit" && form.price !== ""
        ? Number(form.price)
        : null,
    price_per_unit:
      form.pricing_mode === "measured" && form.price_per_unit !== ""
        ? Number(form.price_per_unit)
        : null,
    stock_quantity:
      form.pricing_mode === "measured" && form.stock_quantity !== ""
        ? Number(form.stock_quantity)
        : null,
    min_sale_quantity:
      form.pricing_mode === "measured" && form.min_sale_quantity !== ""
        ? Number(form.min_sale_quantity)
        : null,
    metadata,
  };
}

/**
 * Concentra todo o ciclo de vida do formulário de produto: abrir pra criar,
 * abrir pra editar, upload de imagem, validação e submit. A tela chama
 * essas funções e só decide o que renderizar com base em showForm/editing.
 *
 * onSaved é chamado depois de criar/editar com sucesso — normalmente
 * a tela usa isso pra re-buscar a lista (fetchProducts do useProducts).
 */
export function useProductForm({ trialExpired, onSaved }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [imagePreviews, setImagePreviews] = useState({
    catalog: null,
    vitrine: null,
  });
  const [uploadingSlot, setUploadingSlot] = useState(null); // 'catalog' | 'vitrine' | null

  function openCreate() {
    setShowForm(true);
  }

  function openEdit(product) {
    setEditing(product.id);
    setImagePreviews({
      catalog: product.image_catalog_url || null,
      vitrine: product.image_vitrine_url || null,
    });
    setForm(productToForm(product));
    setShowForm(true);
  }

  function cancel() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setImagePreviews({ catalog: null, vitrine: null });
    setShowForm(false);
  }

  async function handleImageSelect(e, slot) {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      return toast.error(
        "Formato de imagem não suportado (use JPG, PNG ou WEBP)",
      );
    }
    if (file.size > 5 * 1024 * 1024) {
      return toast.error("Imagem muito grande (máx. 5MB)");
    }

    setImagePreviews((prev) => ({
      ...prev,
      [slot]: URL.createObjectURL(file),
    }));
    setUploadingSlot(slot);

    try {
      const url = await uploadProductImage(file);
      const field =
        slot === "catalog" ? "image_catalog_url" : "image_vitrine_url";
      setForm((prev) => ({ ...prev, [field]: url }));
      toast.success("Imagem enviada!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao enviar imagem");
      setImagePreviews((prev) => ({ ...prev, [slot]: null }));
    } finally {
      setUploadingSlot(null);
    }
  }

  function removeImage(slot) {
    const field =
      slot === "catalog" ? "image_catalog_url" : "image_vitrine_url";
    setImagePreviews((prev) => ({ ...prev, [slot]: null }));
    setForm((prev) => ({ ...prev, [field]: "" }));
  }

  function addCustomField() {
    setForm((prev) => ({
      ...prev,
      customFields: [...prev.customFields, { key: "", value: "" }],
    }));
  }

  function removeCustomField(index) {
    setForm((prev) => ({
      ...prev,
      customFields: prev.customFields.filter((_, i) => i !== index),
    }));
  }

  function updateCustomField(index, prop, value) {
    setForm((prev) => {
      const updated = [...prev.customFields];
      updated[index] = { ...updated[index], [prop]: value };
      return { ...prev, customFields: updated };
    });
  }

  function toggleFeatured() {
    setForm((prev) => ({ ...prev, is_featured: !prev.is_featured }));
  }

  async function submit() {
    if (trialExpired) return;

    const validationError = validateForm(form);
    if (validationError) return toast.error(validationError);

    const payload = buildPayload(form);

    setSubmitting(true);
    try {
      if (editing) {
        await productsService.update(editing, payload);
        toast.success("Produto atualizado!");
      } else {
        await productsService.create(payload);
        toast.success("Produto criado!");
      }
      cancel();
      onSaved?.();
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao salvar produto");
    } finally {
      setSubmitting(false);
    }
  }

  return {
    form,
    setForm,
    editing,
    submitting,
    showForm,
    setShowForm,
    imagePreviews,
    uploadingSlot,
    openCreate,
    openEdit,
    cancel,
    handleImageSelect,
    removeImage,
    addCustomField,
    removeCustomField,
    updateCustomField,
    toggleFeatured,
    submit,
  };
}
