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
      .then(({ data }) =>
        setAddons(
          data.map((pa) => ({
            ...pa,
            addon_id: pa.addon_id ?? pa.addon?.id ?? null,
          })),
        ),
      )
      .catch(() => setAddons([]))
      .finally(() => setLoading(false));
  }, [planId]);

  return { addons, loading };
}
