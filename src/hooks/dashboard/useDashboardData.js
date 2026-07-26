import { useEffect, useState } from "react";
import { dashboardService } from "@/services/dashboard";

export function useDashboardData(user) {
  const [instances, setInstances] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [a, b, c] = await Promise.all([
          dashboardService.instances(),
          dashboardService.conversations(),
          dashboardService.stats(),
        ]);
        setInstances(a.data);
        setConversations(b.data);
        setStats(c.data);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const connected = instances.filter((i) => i.status === "connected").length;
  const disconnected = instances.filter((i) => i.status === "disconnected");
  const limit = stats?.plan?.max_messages_per_month ?? 0;
  const used = user?.messages_this_month ?? 0;
  const pct = limit > 0 ? Math.round((used / limit) * 100) : 0;

  return {
    instances,
    conversations,
    stats,
    loading,
    connected,
    disconnected,
    limit,
    used,
    pct,
  };
}
