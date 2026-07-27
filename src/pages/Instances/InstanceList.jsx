import { Smartphone } from "lucide-react";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";
import { InstanceRow } from "./InstanceRow";

function InstanceSkeleton() {
  return (
    <div
      className="flex items-center gap-4 px-4 py-3.5 animate-pulse"
      style={{ borderBottom: "1px solid var(--color-surface-border)" }}
    >
      <div
        className="size-9 rounded-lg shrink-0"
        style={{ background: "var(--color-surface-border)" }}
      />
      <div className="flex flex-col gap-1.5 flex-1">
        <div
          className="h-3 w-1/4 rounded-full"
          style={{ background: "var(--color-surface-border)" }}
        />
        <div
          className="h-2.5 w-1/5 rounded-full"
          style={{ background: "var(--color-surface-border)" }}
        />
      </div>
      <div className="flex gap-2">
        {[7, 20, 7].map((w, i) => (
          <div
            key={i}
            className="h-7 rounded-md"
            style={{
              width: `${w * 4}px`,
              background: "var(--color-surface-border)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// InstanceList — corpo do painel abaixo da barra de criação: skeleton
// enquanto carrega, estado de erro, estado vazio, ou a lista de
// InstanceRow. Puramente apresentacional.
// ---------------------------------------------------------------------------
export function InstanceList({
  instances,
  loading,
  error,
  trialExpired,
  onRetry,
  qrcodes,
  loadingQr,
  onRefreshStatus,
  onFetchQrCode,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="flex flex-col">
        {[1, 2, 3].map((i) => (
          <InstanceSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <ErrorState onRetry={onRetry} />
      </div>
    );
  }

  if (instances.length === 0) {
    return (
      <div className="p-6">
        <EmptyState
          icon={Smartphone}
          title="Nenhuma instância criada"
          description={
            trialExpired
              ? "Assine um plano para criar sua primeira instância WhatsApp."
              : "Digite um nome acima e pressione Enter para criar sua primeira instância WhatsApp."
          }
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {instances.map((instance, i) => (
        <InstanceRow
          key={instance.id}
          instance={instance}
          isLast={i === instances.length - 1}
          qrcode={qrcodes[instance.id]}
          loadingQr={loadingQr[instance.id]}
          onRefreshStatus={onRefreshStatus}
          onFetchQrCode={onFetchQrCode}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
