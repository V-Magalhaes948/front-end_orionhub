import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useInstances } from "@/hooks/instances/useInstances";
import { CreateInstanceBar } from "./CreateInstanceBar";
import { InstanceList } from "./InstanceList";
import { InstanceSelectionGate } from "@/components/instance/InstanceSelectionGate";

function isTrialExpired(user) {
  if (!user) return false;
  if (user.plan_status === "expired") return true;
  if (user.plan_expires_at) {
    return new Date(user.plan_expires_at).getTime() < Date.now();
  }
  return false;
}

export function Instances() {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [selectionPending, setSelectionPending] = useState(false);

  const {
    instances,
    loading,
    error,
    creating,
    qrcodes,
    loadingQr,
    fetchInstances,
    createInstance,
    deleteInstance,
    fetchQrCode,
    refreshStatus,
  } = useInstances();

  const trialExpired = isTrialExpired(user);

  useEffect(() => {
    setSelectionPending(user?.instance_selection_pending ?? false);
  }, [user?.instance_selection_pending]);

  async function handleCreate() {
    if (trialExpired) return;
    const ok = await createInstance(name);
    if (ok) setName("");
  }

  if (selectionPending) {
    return (
      <InstanceSelectionGate
        onResolved={() => {
          setSelectionPending(false);
          fetchInstances();
        }}
      />
    );
  }

  return (
    <div
      className="flex flex-col gap-5 h-full p-6 overflow-y-auto"
      style={{ background: "var(--color-surface-base)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-xl font-bold"
            style={{
              color: "var(--color-text-primary)",
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "-0.4px",
            }}
          >
            Instâncias
          </h1>
          <p
            className="text-xs mt-0.5"
            style={{ color: "var(--color-text-ghost)" }}
          >
            Gerencie suas conexões com o WhatsApp
          </p>
        </div>
        <span
          className="text-xs font-medium rounded-full px-3 py-1"
          style={{
            color: "var(--color-text-muted)",
            background: "var(--color-surface-raised)",
            border: "1px solid var(--color-surface-border)",
          }}
        >
          {loading ? "—" : instances.length} instância
          {instances.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Painel */}
      <div
        className="flex flex-col flex-1 overflow-hidden rounded-xl"
        style={{
          background: "var(--color-surface-raised)",
          border: "1px solid var(--color-surface-border)",
        }}
      >
        <CreateInstanceBar
          trialExpired={trialExpired}
          name={name}
          onChangeName={setName}
          onCreate={handleCreate}
          creating={creating}
        />

        <div className="flex-1 overflow-y-auto">
          <InstanceList
            instances={instances}
            loading={loading}
            error={error}
            trialExpired={trialExpired}
            onRetry={fetchInstances}
            qrcodes={qrcodes}
            loadingQr={loadingQr}
            onRefreshStatus={refreshStatus}
            onFetchQrCode={fetchQrCode}
            onDelete={deleteInstance}
          />
        </div>
      </div>
    </div>
  );
}
