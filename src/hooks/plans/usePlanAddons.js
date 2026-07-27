import { useEffect, useState } from "react";
import api from "../../services/api";

export function usePlanAddons(planId) {
  const [addons, setAddons] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!planId) {
      setAddons([]);
      return;
    }
    setLoading(true);
    api
      .get(`/plans/${planId}/addons`)
      .then(({ data }) => setAddons(data))
      .catch(() => setAddons([]))
      .finally(() => setLoading(false));
  }, [planId]);

  return { addons, loading };
}
