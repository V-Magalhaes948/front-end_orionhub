import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";
import { useAuth } from "@/contexts/AuthContext";
import { instancesService } from "@/services/instances";

export function useInstanceStatus() {
  const { user } = useAuth();
  const [disconnectedInstances, setDisconnectedInstances] = useState([]);
  const canUseInstances = (user?.plan?.max_instances ?? 0) > 0;

  useEffect(() => {
    if (!user?.id || !canUseInstances) return;

    async function hydrate() {
      try {
        const { data } = await instancesService.list();
        const disconnected = data
          .filter((i) => i.status === "disconnected")
          .map((i) => ({ instanceId: i.id, name: i.name }));
        setDisconnectedInstances(disconnected);
      } catch (err) {
        console.error(
          "[useInstanceStatus] Falha ao hidratar status:",
          err.message,
        );
      }
    }

    hydrate();
  }, [user?.id, canUseInstances]);

  useEffect(() => {
    if (!user?.id || !canUseInstances) return;

    const socket = getSocket();

    function handleNotification(notification) {
      if (notification.type === "instance_disconnected") {
        setDisconnectedInstances((prev) => {
          if (prev.some((i) => i.instanceId === notification.instanceId))
            return prev;
          return [
            ...prev,
            {
              instanceId: notification.instanceId,
              name: notification.instanceName,
            },
          ];
        });
      }

      if (notification.type === "instance_reconnected") {
        setDisconnectedInstances((prev) =>
          prev.filter((i) => i.instanceId !== notification.instanceId),
        );
      }
    }

    socket.on("notification", handleNotification);
    return () => socket.off("notification", handleNotification);
  }, [user?.id, canUseInstances]);

  return { disconnectedInstances };
}
