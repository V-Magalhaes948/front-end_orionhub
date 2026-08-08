import { createContext, useContext, useState, useEffect, useMemo } from "react";
import api from "@/services/api";
import { connectSocket, disconnectSocket, getSocket } from "@/lib/socket";

export const AuthContext = createContext({});

function computeTrialExpired(user) {
  if (!user) return false;
  if (user.plan_status === "expired") return true;
  if (user.plan_expires_at) {
    return new Date(user.plan_expires_at).getTime() < Date.now();
  }
  return false;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refreshUser() {
    try {
      const { data } = await api.get("/users/me");
      setUser(data);
    } catch {
      // sessão pode ter caído nesse meio-tempo, o interceptor do axios cuida do logout
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    api
      .get("/users/me")
      .then(({ data }) => {
        setUser(data);
        connectSocket();
      })
      .catch(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!user) return;

    const s = getSocket();

    function handleNotification(payload) {
      if (
        payload.type === "product_selection_required" ||
        payload.type === "instance_selection_required"
      ) {
        refreshUser();
      }
    }

    s.on("notification", handleNotification);
    return () => s.off("notification", handleNotification);
  }, [user?.id]);

  async function login(email, password) {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", data.token);
    localStorage.setItem("refreshToken", data.refreshToken);

    const { data: userData } = await api.get("/users/me");
    setUser(userData);
    connectSocket();

    return data;
  }

  async function logout() {
    const refreshToken = localStorage.getItem("refreshToken");
    await api.post("/auth/logout", { refreshToken }).catch(() => {});
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    disconnectSocket();
    setUser(null);
  }

  const trialExpired = useMemo(() => computeTrialExpired(user), [user]);

  const hasEssentialOrAbove = useMemo(() => {
    if (!user?.plan) return false;
    return user.plan_status === "active";
  }, [user]);

  const hasBotAccess = useMemo(
    () => (user?.plan?.max_messages_per_month ?? 0) > 0,
    [user],
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        refreshUser,
        trialExpired,
        hasEssentialOrAbove,
        hasBotAccess,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
