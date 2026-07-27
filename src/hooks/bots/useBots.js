import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { botsService } from "@/services/bots";
import { instancesService } from "@/services/instances";

export function useBots() {
  const [bots, setBots] = useState([]);
  const [instances, setInstances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const [botsRes, instancesRes] = await Promise.all([
        botsService.list(),
        instancesService.list(),
      ]);
      setBots(botsRes.data);
      setInstances(instancesRes.data.filter((i) => i.status === "connected"));
    } catch {
      setError(true);
      toast.error("Erro ao carregar dados");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  async function deleteBot(id) {
    try {
      await botsService.delete(id);
      toast.success("Bot removido");
      setBots((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao remover bot");
    }
  }

  return { bots, instances, loading, error, fetchData, deleteBot };
}
