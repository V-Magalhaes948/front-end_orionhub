import { useState, useEffect } from "react";
import { plansService } from "@/services/plans";

export function usePlans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    plansService
      .list("/plans")
      .then((res) => setPlans(res.data))
      .finally(() => setLoading(false));
  }, []);

  return { plans, loading };
}
