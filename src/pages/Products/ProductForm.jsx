import { Plus, Star, Trash2, X } from "lucide-react";
import {
  sanitizeDecimalInput,
  blockNonNumericKeys,
  displayCurrency,
  formatCurrencyFromDigits,
} from "@/lib/utils";
import { ImageSlot } from "@/components/product/ImageSlot";
import { UNIT_OPTIONS } from "@/hooks/products/useProductForm";

const fieldLabel = {
  fontSize: 11,
  fontWeight: 500,
  color: "var(--color-text-dim)",
  letterSpacing: "0.2px",
  marginBottom: 6,
  display: "block",
};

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

const actionBtn = (primary = false) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: 32,
  padding: "0 16px",
  borderRadius: 8,
  fontSize: 12,
  fontWeight: 600,
  cursor: "pointer",
  transition: "opacity 0.15s",
  ...(primary
    ? {
        background: "linear-gradient(135deg, #6366F1, #7C3AED)",
        color: "#fff",
        border: "none",
      }
    : {
        background: "transparent",
        color: "var(--color-text-dim)",
        border: "1px solid var(--color-surface-border)",
      }),
});

const modeToggleBtn = (active) => ({
  ...inputStyle,
  width: "auto",
  padding: "0 16px",
  cursor: "pointer",
  fontWeight: 600,
  borderColor: active ? "#7C3AED" : "var(--color-surface-border)",
  color: active ? "#A855F7" : "var(--color-text-dim)",
  background: active ? "rgba(124,58,237,0.08)" : "var(--color-surface-base)",
});

const focusHandlers = {
  onFocus: (e) => (e.target.style.borderColor = "#7C3AED"),
  onBlur: (e) => (e.target.style.borderColor = "var(--color-surface-border)"),
};

export function ProductForm({
  form,
  setForm,
  editing,
  submitting,
  trialExpired,
  imagePreviews,
  uploadingSlot,
  featuredCount,
  maxFeatured,
  onImageSelect,
  onRemoveImage,
  onToggleFeatured,
  onAddCustomField,
  onRemoveCustomField,
  onUpdateCustomField,
  onCancel,
  onSubmit,
}) {
  return (
    <div
      className="flex flex-col gap-4 p-5 rounded-xl"
      style={{
        border: "1px solid rgba(124,58,237,0.2)",
        background: "var(--color-surface-raised)",
      }}
    >
      <div className="flex items-center justify-between">
        <p
          className="text-sm font-semibold"
          style={{
            color: "var(--color-text-primary)",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          {editing ? "Editar produto" : "Novo produto"}
        </p>
        <button
          onClick={onCancel}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--color-text-ghost)",
            display: "flex",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "var(--color-text-primary)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--color-text-ghost)")
          }
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label style={fieldLabel}>Nome</label>
          <input
            placeholder="ex: Decant Bleu de Chanel 5ml"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={inputStyle}
            {...focusHandlers}
          />
        </div>

        <div className="flex flex-col">
          <label style={fieldLabel}>Categoria</label>
          <input
            placeholder="ex: Masculino, Decant, Importado"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            style={inputStyle}
            {...focusHandlers}
          />
        </div>

        <div className="flex flex-col">
          <label style={fieldLabel}>Marca</label>
          <input
            placeholder="ex: Chanel, Nike, Ambev"
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
            style={inputStyle}
            {...focusHandlers}
          />
        </div>

        {/* Vitrine */}
        <div className="flex flex-col col-span-2 gap-2">
          <label style={fieldLabel}>Vitrine</label>
          <button
            type="button"
            onClick={onToggleFeatured}
            disabled={featuredCount >= maxFeatured && !form.is_featured}
            style={{
              ...inputStyle,
              width: "fit-content",
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "0 16px",
              cursor:
                featuredCount >= maxFeatured && !form.is_featured
                  ? "not-allowed"
                  : "pointer",
              opacity:
                featuredCount >= maxFeatured && !form.is_featured ? 0.5 : 1,
              borderColor: form.is_featured
                ? "#FBBF24"
                : "var(--color-surface-border)",
              background: form.is_featured
                ? "rgba(251,191,36,0.1)"
                : "var(--color-surface-base)",
              color: form.is_featured ? "#FBBF24" : "var(--color-text-dim)",
              fontWeight: 600,
            }}
          >
            <Star
              className="size-3.5"
              fill={form.is_featured ? "#FBBF24" : "none"}
            />
            {form.is_featured ? "Está na vitrine" : "Adicionar à vitrine"}
          </button>
          <span
            className="text-xs"
            style={{ color: "var(--color-text-ghost)" }}
          >
            {featuredCount >= maxFeatured && !form.is_featured
              ? `Você já tem ${maxFeatured} produtos na vitrine. Remova um antes de adicionar outro.`
              : `${featuredCount}/${maxFeatured} produtos na vitrine`}
          </span>
        </div>

        {/* Modo de venda */}
        <div className="flex flex-col col-span-2 gap-2">
          <label style={fieldLabel}>Como esse produto é vendido?</label>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              type="button"
              onClick={() => setForm({ ...form, pricing_mode: "unit" })}
              style={modeToggleBtn(form.pricing_mode === "unit")}
            >
              Preço fechado
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, pricing_mode: "measured" })}
              style={modeToggleBtn(form.pricing_mode === "measured")}
            >
              Fracionado / avulso
            </button>
          </div>
        </div>

        {form.pricing_mode === "unit" && (
          <div className="flex flex-col">
            <label style={fieldLabel}>Preço (R$)</label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="R$ 0,00"
              value={form.price ? displayCurrency(form.price) : ""}
              onChange={(e) => {
                const decimal = formatCurrencyFromDigits(e.target.value);
                setForm({ ...form, price: decimal });
              }}
              style={inputStyle}
              {...focusHandlers}
            />
          </div>
        )}

        {form.pricing_mode === "measured" && (
          <>
            <div className="flex flex-col">
              <label style={fieldLabel}>Unidade de medida</label>
              <select
                value={form.unit_label}
                onChange={(e) =>
                  setForm({ ...form, unit_label: e.target.value })
                }
                style={inputStyle}
                {...focusHandlers}
              >
                {UNIT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col">
              <label style={fieldLabel}>Preço por {form.unit_label} (R$)</label>
              <input
                type="text"
                inputMode="numeric"
                placeholder="R$ 0,00"
                value={
                  form.price_per_unit
                    ? displayCurrency(form.price_per_unit)
                    : ""
                }
                onChange={(e) => {
                  const decimal = formatCurrencyFromDigits(e.target.value);
                  setForm({ ...form, price_per_unit: decimal });
                }}
                style={inputStyle}
                {...focusHandlers}
              />
            </div>

            <div className="flex flex-col">
              <label style={fieldLabel}>
                Estoque disponível ({form.unit_label})
              </label>
              <input
                type="text"
                inputMode="decimal"
                placeholder="ex: 100"
                value={form.stock_quantity}
                onChange={(e) => {
                  const sanitized = sanitizeDecimalInput(e.target.value);
                  if (sanitized !== null) {
                    setForm({ ...form, stock_quantity: sanitized });
                  }
                }}
                onKeyDown={blockNonNumericKeys}
                onWheel={(e) => e.target.blur()}
                style={inputStyle}
                {...focusHandlers}
              />
            </div>

            <div className="flex flex-col">
              <label style={fieldLabel}>Venda mínima ({form.unit_label})</label>
              <input
                type="text"
                inputMode="decimal"
                placeholder="ex: 3"
                value={form.min_sale_quantity}
                onChange={(e) => {
                  const sanitized = sanitizeDecimalInput(e.target.value);
                  if (sanitized !== null) {
                    setForm({ ...form, min_sale_quantity: sanitized });
                  }
                }}
                onKeyDown={blockNonNumericKeys}
                onWheel={(e) => e.target.blur()}
                style={inputStyle}
                {...focusHandlers}
              />
            </div>
          </>
        )}

        <div className="flex gap-4 col-span-2">
          <ImageSlot
            label="Imagem — Catálogo"
            hint="Foto principal do produto"
            preview={imagePreviews.catalog}
            uploading={uploadingSlot === "catalog"}
            onSelect={(e) => onImageSelect(e, "catalog")}
            onRemove={() => onRemoveImage("catalog")}
          />
          <ImageSlot
            label="Imagem — Vitrine"
            hint="Foto de destaque/vitrine"
            preview={imagePreviews.vitrine}
            uploading={uploadingSlot === "vitrine"}
            onSelect={(e) => onImageSelect(e, "vitrine")}
            onRemove={() => onRemoveImage("vitrine")}
          />
        </div>

        <div className="flex flex-col col-span-2">
          <label style={fieldLabel}>Descrição</label>
          <textarea
            placeholder="Detalhes do produto, notas olfativas, composição, etc."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            style={{
              ...inputStyle,
              height: "auto",
              minHeight: 72,
              padding: "8px 12px",
              resize: "vertical",
            }}
            {...focusHandlers}
          />
        </div>

        {/* Campos customizados */}
        <div className="flex flex-col gap-2 pt-1 col-span-2">
          <div className="flex items-center justify-between">
            <label style={fieldLabel}>Campos adicionais</label>
            <button
              onClick={onAddCustomField}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: 11,
                fontWeight: 600,
                color: "#A855F7",
              }}
            >
              <Plus className="size-3" /> Adicionar campo
            </button>
          </div>

          {form.customFields.length === 0 ? (
            <p className="text-xs" style={{ color: "var(--color-text-ghost)" }}>
              Ex: notas olfativas, tamanho, cor, material — depende do seu
              nicho.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {form.customFields.map((field, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    placeholder="Nome (ex: Cor)"
                    value={field.key}
                    onChange={(e) =>
                      onUpdateCustomField(index, "key", e.target.value)
                    }
                    style={{ ...inputStyle, flex: 1 }}
                    {...focusHandlers}
                  />
                  <input
                    placeholder="Valor (ex: Azul)"
                    value={field.value}
                    onChange={(e) =>
                      onUpdateCustomField(index, "value", e.target.value)
                    }
                    style={{ ...inputStyle, flex: 1 }}
                    {...focusHandlers}
                  />
                  <button
                    onClick={() => onRemoveCustomField(index)}
                    title="Remover campo"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      border: "none",
                      background: "transparent",
                      color: "var(--color-text-ghost)",
                      cursor: "pointer",
                      flexShrink: 0,
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#f87171")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--color-text-ghost)")
                    }
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-2 justify-end pt-1">
        <button onClick={onCancel} style={actionBtn(false)}>
          Cancelar
        </button>
        <button
          onClick={onSubmit}
          disabled={submitting || trialExpired}
          style={{
            ...actionBtn(true),
            opacity: submitting || trialExpired ? 0.7 : 1,
          }}
        >
          {submitting
            ? "Salvando..."
            : editing
              ? "Atualizar produto"
              : "Criar produto"}
        </button>
      </div>
    </div>
  );
}
