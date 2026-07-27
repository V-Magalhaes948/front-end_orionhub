import { useEffect, useState, useRef } from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// DropdownSelect — select customizado genérico, sem nada específico de bot.
// Aceita tanto `{ id, label }` quanto `{ value, label }` como opções, e
// também o formato de instância (`instance_id` + `phone_number`) usado
// quando `options` vem direto de instancesService.
// ---------------------------------------------------------------------------
export function DropdownSelect({ value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const selected = options.find((o) => o.id === value || o.value === value);
  const displayLabel = selected
    ? selected.label ||
      `${selected.name}${selected.phone_number ? ` (+${selected.phone_number})` : ""}`
    : placeholder;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 36,
          width: "100%",
          padding: "0 12px",
          borderRadius: 8,
          border: "1px solid var(--color-surface-border)",
          background: "var(--color-surface-base)",
          fontSize: 13,
          color: selected
            ? "var(--color-text-primary)"
            : "var(--color-text-ghost)",
          cursor: "pointer",
          transition: "border-color 0.15s",
          outline: "none",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.borderColor = "rgba(124,58,237,0.4)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.borderColor = "var(--color-surface-border)")
        }
        onFocus={(e) => (e.currentTarget.style.borderColor = "#7C3AED")}
        onBlur={(e) =>
          (e.currentTarget.style.borderColor = "var(--color-surface-border)")
        }
      >
        <span className="truncate">{displayLabel}</span>
        <ChevronDown
          className={cn(
            "size-3.5 shrink-0 ml-2 transition-transform",
            open && "rotate-180",
          )}
          style={{ color: "var(--color-text-ghost)" }}
        />
      </button>

      {open && (
        <div
          className="absolute left-0 right-0 top-10 z-50 overflow-hidden"
          style={{
            borderRadius: 10,
            border: "1px solid var(--color-surface-border)",
            background: "var(--color-surface-raised)",
            boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
          }}
        >
          {options.length === 0 ? (
            <div
              style={{
                padding: "10px 12px",
                fontSize: 12,
                color: "var(--color-text-ghost)",
              }}
            >
              Nenhuma instância conectada
            </div>
          ) : (
            options.map((opt) => {
              const optVal = opt.id ?? opt.value;
              const optLabel =
                opt.label ||
                `${opt.name}${opt.phone_number ? ` (+${opt.phone_number})` : ""}`;
              const isSelected = value === optVal;
              return (
                <button
                  key={optVal}
                  type="button"
                  onClick={() => {
                    onChange(optVal);
                    setOpen(false);
                  }}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors"
                  style={{
                    fontSize: 12,
                    border: "none",
                    cursor: "pointer",
                    color: isSelected
                      ? "#A855F7"
                      : "var(--color-text-secondary)",
                    fontWeight: isSelected ? 600 : 400,
                    background: "transparent",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "rgba(124,58,237,0.06)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  {optLabel}
                  {isSelected && (
                    <Check
                      className="size-3 shrink-0"
                      style={{ color: "#A855F7" }}
                    />
                  )}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
