import { useState, useEffect } from "react";
import { promptTemplatesService } from "@/services/promptTemplates";

export function usePromptTemplates() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTemplates() {
      try {
        const { data } = await promptTemplatesService.list();
        setTemplates(data);
      } catch {
        // Falha silenciosa — o seletor de nicho é um "atalho opcional",
        // não bloqueia o usuário de criar/editar o bot manualmente.
      } finally {
        setLoading(false);
      }
    }
    loadTemplates();
  }, []);

  return { templates, loading };
}
