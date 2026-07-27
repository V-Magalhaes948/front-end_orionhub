import { Loader2, Package, X } from "lucide-react";
import { RemoteImage } from "./RemoteImage";

export function ImageSlot({
  label,
  hint,
  preview,
  uploading,
  onSelect,
  onRemove,
}) {
  const labelStyle = {
    fontSize: 11,
    fontWeight: 500,
    color: "var(--color-text-dim)",
    letterSpacing: "0.2px",
    marginBottom: 6,
    display: "block",
  };

  return (
    <div className="flex flex-col gap-2 flex-1">
      <label style={labelStyle}>{label}</label>
      <div
        className="flex items-center gap-3"
        style={{
          padding: 12,
          borderRadius: 10,
          border: "1px solid var(--color-surface-border)",
          background: "var(--color-surface-base)",
        }}
      >
        <div
          className="flex items-center justify-center shrink-0 overflow-hidden"
          style={{
            width: 64,
            height: 64,
            borderRadius: 6,
            background: "rgba(124,58,237,0.12)",
            border: "1px solid rgba(124,58,237,0.25)",
          }}
        >
          {uploading ? (
            <Loader2
              className="size-4 animate-spin"
              style={{ color: "#A855F7" }}
            />
          ) : preview ? (
            <RemoteImage
              src={preview}
              alt={label}
              className="size-full"
              style={{ objectFit: "contain" }}
              fallback={
                <Package className="size-5" style={{ color: "#A855F7" }} />
              }
            />
          ) : (
            <Package className="size-5" style={{ color: "#A855F7" }} />
          )}
        </div>

        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
          <label
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: 30,
              padding: "0 14px",
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 600,
              cursor: uploading ? "not-allowed" : "pointer",
              opacity: uploading ? 0.6 : 1,
              background: "rgba(124,58,237,0.12)",
              color: "#A855F7",
              border: "1px solid rgba(124,58,237,0.25)",
              width: "fit-content",
            }}
          >
            {preview ? "Trocar" : "Selecionar"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={onSelect}
              disabled={uploading}
              style={{ display: "none" }}
            />
          </label>
          <span
            className="text-xs"
            style={{ color: "var(--color-text-ghost)" }}
          >
            {hint}
          </span>
        </div>

        {preview && (
          <button
            onClick={onRemove}
            title="Remover imagem"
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
            <X className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
}
