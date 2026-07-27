import { useState, useCallback } from "react";
import { instancesService } from "@/services/instances";
import { conversationsService } from "@/services/conversations";
import { botsService } from "@/services/bots";

export function useSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState({
    instances: [],
    conversations: [],
    bots: [],
  });
  const [data, setData] = useState({
    instances: [],
    conversations: [],
    bots: [],
  });
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  async function loadData() {
    if (loaded) return;
    setLoading(true);
    try {
      const [instRes, convRes, botsRes] = await Promise.all([
        instancesService.list(),
        conversationsService.list("", "open"),
        botsService.list(),
      ]);
      setData({
        instances: instRes.data,
        conversations: convRes.data,
        bots: botsRes.data,
      });
      setLoaded(true);
    } catch {
      //
    } finally {
      setLoading(false);
    }
  }

  const search = useCallback(
    (q) => {
      setQuery(q);
      if (!q.trim()) {
        setResults({ instances: [], conversations: [], bots: [] });
        return;
      }
      const lower = q.toLowerCase();
      setResults({
        instances: data.instances.filter((i) =>
          i.instance_id.toLowerCase().includes(lower),
        ),
        conversations: data.conversations.filter(
          (c) =>
            c.contact_name?.toLowerCase().includes(lower) ||
            c.contact_phone?.includes(lower),
        ),
        bots: data.bots.filter((b) => b.name.toLowerCase().includes(lower)),
      });
    },
    [data],
  );

  return { query, search, results, loading, loadData };
}
