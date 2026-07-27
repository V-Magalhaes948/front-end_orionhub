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
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <PlanBanner />
        {disconnectedInstances.length > 0 && (
          <DisconnectedAlert
            disconnected={disconnectedInstances}
            onReconnect={() => navigate("/instances")}
          />
        )}
        <main className="flex-1 overflow-hidden">{children}</main>
      </div>
    </div>
  );
}
