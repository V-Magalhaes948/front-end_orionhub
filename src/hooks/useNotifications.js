import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getSocket } from "@/lib/socket";
import { useAuth } from "@/contexts/AuthContext";

export function useNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!user?.id) return;

    const socket = getSocket();

    function handleNotification(notification) {
      console.log("[useNotifications] recebido:", notification);

      setNotifications((prev) => [notification, ...prev].slice(0, 20));
      setUnread((prev) => prev + 1);

      toast(notification.title ?? "Nova notificação", {
        description: notification.message ?? undefined,
        duration: 6000,
      });
    }

    socket.on("notification", handleNotification);

    return () => {
      socket.off("notification", handleNotification);
    };
  }, [user?.id]);

  function markAsRead() {
    setUnread(0);
  }

  return { notifications, unread, markAsRead };
}
