import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { instancesService } from "@/services/instances";

export function useInstances() {
  const [instances, setInstances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [creating, setCreating] = useState(false);
  const [qrcodes, setQrcodes] = useState({});
  const [loadingQr, setLoadingQr] = useState({});

  const fetchInstances = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const { data } = await instancesService.list();
      setInstances(data);
    } catch {
      setError(true);
      toast.error("Erro ao carregar instâncias");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInstances();
  }, [fetchInstances]);

  async function createInstance(name) {
    if (!name.trim()) {
      toast.error("Digite um nome para a instância");
      return false;
    }
    setCreating(true);
    try {
      await instancesService.create({ name: name.trim() });
      toast.success("Instância criada!");
      await fetchInstances();
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao criar instância");
      return false;
    } finally {
      setCreating(false);
    }
  }

  async function deleteInstance(id) {
    try {
      await instancesService.delete(id);
      toast.success("Instância removida");
      setInstances((prev) => prev.filter((i) => i.id !== id));
      setQrcodes((prev) => {
        const n = { ...prev };
        delete n[id];
        return n;
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao remover instância");
    }
  }

  async function fetchQrCode(id) {
    setLoadingQr((prev) => ({ ...prev, [id]: true }));
    try {
      const { data } = await instancesService.qrcode(id);
      setQrcodes((prev) => ({ ...prev, [id]: data.qrcode }));
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao gerar QR Code");
    } finally {
      setLoadingQr((prev) => ({ ...prev, [id]: false }));
    }
  }

  async function refreshStatus(id) {
    try {
      const { data } = await instancesService.status(id);
      setInstances((prev) =>
        prev.map((i) =>
          i.id === id
            ? { ...i, status: data.status, phone_number: data.phone_number }
            : i,
        ),
      );
      if (data.status === "connected") {
        setQrcodes((prev) => {
          const n = { ...prev };
          delete n[id];
          return n;
        });
        toast.success("Instância conectada!");
      }
    } catch {
      toast.error("Erro ao verificar status");
    }
  }

  return {
    instances,
    loading,
    error,
    creating,
    qrcodes,
    loadingQr,
    fetchInstances,
    createInstance,
    deleteInstance,
    fetchQrCode,
    refreshStatus,
  };
}
