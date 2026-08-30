import { useNavigate } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { PlanBanner } from "@/components/plan/PlanBanner";
import { DisconnectedAlert } from "@/components/DisconnectedAlert";
import { useInstanceStatus } from "@/hooks/instances/useInstanceStatus";

export function Layout({ children }) {
  const navigate = useNavigate();
  const { disconnectedInstances } = useInstanceStatus();

  return (
    <div
      className="flex h-screen"
      style={{ background: "var(--color-canvas)" }}
    >
      <Sidebar />

      <div
        className="flex flex-1 flex-col overflow-hidden"
        style={{
          margin: 16,
          background: "var(--color-surface-base)",
          border: "1px solid var(--color-surface-border)",
          borderRadius: 16,
          boxSizing: "border-box",
          boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)",
        }}
      >
        <Header />
        <PlanBanner />
        {disconnectedInstances.length > 0 && (
          <DisconnectedAlert
            disconnected={disconnectedInstances}
            onReconnect={() => navigate("/instances")}
          />
        )}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
