import { useState, useEffect, useCallback, useRef } from "react";
import api from "../../services/api";

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove acentos
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const RESERVED_SLUGS = [
  "admin",
  "api",
  "app",
  "login",
  "register",
  "dashboard",
  "settings",
  "webhook",
  "uploads",
  "static",
  "assets",
];

export default function StoreFrontForm({ onSuccess }) {
  const [storeName, setStoreName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouchedManually, setSlugTouchedManually] = useState(false);
  const [checking, setChecking] = useState(false);
  const [available, setAvailable] = useState(null); // null | true | false
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const debounceRef = useRef(null);

  useEffect(() => {
    if (!slugTouchedManually) {
      setSlug(slugify(storeName));
    }
  }, [storeName, slugTouchedManually]);

  const checkAvailability = useCallback((value) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!value || value.length < 3) {
      setAvailable(null);
      return;
    }

    if (RESERVED_SLUGS.includes(value)) {
      setAvailable(false);
      setError("Esse path é reservado pelo sistema.");
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setChecking(true);
      setError("");
      try {
        const { data } = await api.get(`/v1/stores/check-slug/${value}`);
        setAvailable(data.available);
        if (!data.available) setError("Esse path já está em uso.");
      } catch {
        setError("Não foi possível verificar a disponibilidade.");
        setAvailable(null);
      } finally {
        setChecking(false);
      }
    }, 500);
  }, []);

  useEffect(() => {
    checkAvailability(slug);
  }, [slug, checkAvailability]);

  const handleSlugChange = (e) => {
    setSlugTouchedManually(true);
    setSlug(slugify(e.target.value));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!available || checking) return;

    setSubmitting(true);
    setError("");
    try {
      const { data } = await api.post("/v1/stores", { slug });
      onSuccess?.(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Erro ao criar a loja. Tente novamente.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const isValidFormat = /^[a-z0-9-]{3,50}$/.test(slug);

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.field}>
        <label style={styles.label}>Nome da loja</label>
        <input
          type="text"
          value={storeName}
          onChange={(e) => setStoreName(e.target.value)}
          placeholder="Ex: Loja do Vinicius"
          style={styles.input}
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Path da loja</label>
        <div style={styles.slugPreview}>
          <span style={styles.slugPrefix}>orionhub.space/</span>
          <input
            type="text"
            value={slug}
            onChange={handleSlugChange}
            placeholder="minha-loja"
            style={styles.slugInput}
          />
        </div>

        {slug && !isValidFormat && (
          <span style={styles.hintError}>
            Use apenas letras minúsculas, números e hífens (mín. 3 caracteres).
          </span>
        )}

        {slug && isValidFormat && (
          <span
            style={{
              ...styles.hint,
              color: checking
                ? "var(--text-secondary)"
                : available
                  ? "var(--color-success, #22c55e)"
                  : "var(--color-error, #ef4444)",
            }}
          >
            {checking
              ? "Verificando disponibilidade..."
              : available
                ? "✓ Disponível"
                : error || "✗ Indisponível"}
          </span>
        )}
      </div>

      {error && !slug && <span style={styles.hintError}>{error}</span>}

      <button
        type="submit"
        disabled={!available || checking || submitting || !isValidFormat}
        style={{
          ...styles.button,
          opacity: !available || checking || submitting ? 0.5 : 1,
          cursor:
            !available || checking || submitting ? "not-allowed" : "pointer",
        }}
      >
        {submitting ? "Criando..." : "Criar loja"}
      </button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    fontFamily: "'Space Grotesk', sans-serif",
    maxWidth: "440px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "14px",
    fontWeight: 500,
    color: "var(--text-primary)",
  },
  input: {
    padding: "10px 14px",
    borderRadius: "var(--radius-md, 8px)",
    border: "1px solid var(--border-color)",
    background: "var(--bg-surface)",
    color: "var(--text-primary)",
    fontSize: "14px",
    fontFamily: "inherit",
  },
  slugPreview: {
    display: "flex",
    alignItems: "center",
    borderRadius: "var(--radius-md, 8px)",
    border: "1px solid var(--border-color)",
    background: "var(--bg-surface)",
    overflow: "hidden",
  },
  slugPrefix: {
    padding: "10px 0 10px 14px",
    fontSize: "14px",
    color: "var(--text-secondary)",
    whiteSpace: "nowrap",
  },
  slugInput: {
    flex: 1,
    padding: "10px 14px 10px 4px",
    border: "none",
    background: "transparent",
    color: "var(--text-primary)",
    fontSize: "14px",
    fontFamily: "inherit",
    outline: "none",
  },
  hint: {
    fontSize: "13px",
  },
  hintError: {
    fontSize: "13px",
    color: "var(--color-error, #ef4444)",
  },
  button: {
    padding: "12px 20px",
    borderRadius: "var(--radius-md, 8px)",
    border: "none",
    background: "var(--color-primary)",
    color: "#fff",
    fontWeight: 600,
    fontSize: "14px",
    fontFamily: "inherit",
  },
};
