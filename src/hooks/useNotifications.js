import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import { getSocket } from "@/lib/socket";
import { useAuth } from "@/contexts/AuthContext";
import { notificationsService } from "@/services/notificationsService";

export function useNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unread, setUnread] = useState(0);

  const syncMissed = useCallback(async () => {
    try {
      const { data } = await notificationsService.list(true);

      if (!data.length) return;

      setNotifications((prev) => {
        const knownIds = new Set(prev.map((n) => n.id).filter(Boolean));
        const fresh = data.filter((n) => !knownIds.has(n.id));
        return [...fresh, ...prev].slice(0, 20);
      });
      setUnread((prev) => prev + data.length);
    } catch (err) {
      console.error(
        "[useNotifications] Erro ao sincronizar notificações perdidas:",
        err.message,
      );
    }
  }, []);

  useEffect(() => {
    console.log("[useNotifications] effect rodou, user?.id =", user?.id);
    if (!user?.id) return;

    const socket = getSocket();
    console.log(
      "[useNotifications] listener registrado, socket.id =",
      socket.id,
      "connected =",
      socket.connected,
    );

    function handleNotification(notification) {
      setNotifications((prev) => {
        if (notification.id && prev.some((n) => n.id === notification.id)) {
          return prev;
        }
        return [notification, ...prev].slice(0, 20);
      });
      setUnread((prev) => prev + 1);

      toast(notification.title ?? "Nova notificação", {
        description: notification.message ?? undefined,
        duration: 6000,
      });
    }

    socket.on("notification", handleNotification);
    socket.on("connect", syncMissed);

    syncMissed();

    return () => {
      socket.off("notification", handleNotification);
      socket.off("connect", syncMissed);
    };
  }, [user?.id, syncMissed]);

  async function markAsRead() {
    setUnread(0);
    try {
      await notificationsService.markAllRead();
    } catch (err) {
      console.error(
        "[useNotifications] Erro ao marcar notificações como lidas:",
        err.message,
      );
    }
  }

  return { notifications, unread, markAsRead };
}
