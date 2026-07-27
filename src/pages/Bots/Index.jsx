import { Plus } from "lucide-react";
import { useBots } from "@/hooks/bots/useBots";
import { useBotForm } from "@/hooks/bots/useBotForm";
import { useBotFlow } from "@/hooks/bots/useBotFlow";
import { BotForm } from "./BotForm";
import { BotList } from "./BotList";

function actionBtn(primary = false) {
  return {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: 32,
    padding: "0 16px",
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
    transition: "opacity 0.15s",
    ...(primary
      ? {
          background: "linear-gradient(135deg, #6366F1, #7C3AED)",
          color: "#fff",
          border: "none",
        }
      : {
          background: "transparent",
          color: "var(--color-text-dim)",
          border: "1px solid var(--color-surface-border)",
        }),
  };
}

export function Bots() {
  const { bots, instances, loading, error, fetchData, deleteBot } = useBots();

  const flow = useBotFlow();

  const {
    form,
    setForm,
    editing,
    submitting,
    showForm,
    setShowForm,
    handleEdit,
    handleCancel,
    handleSubmit,
  } = useBotForm({
    onSaved: fetchData,
    onEnterEdit: flow.loadFlow,
    onExitEdit: flow.resetFlow,
  });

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
            Bots
          </h1>
          <p
            className="text-xs mt-0.5"
            style={{ color: "var(--color-text-ghost)" }}
          >
            Gerencie seus bots de atendimento
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-medium rounded-full px-3 py-1"
            style={{
              color: "var(--color-text-muted)",
              background: "var(--color-surface-raised)",
              border: "1px solid var(--color-surface-border)",
            }}
          >
            {loading ? "—" : bots.length} bot{bots.length !== 1 ? "s" : ""}
          </span>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              style={{ ...actionBtn(true), gap: 6 }}
            >
              <Plus className="size-3.5" /> Novo bot
            </button>
          )}
        </div>
      </div>

      {/* Formulário */}
      {showForm && (
        <BotForm
          form={form}
          setForm={setForm}
          editing={editing}
          submitting={submitting}
          instances={instances}
          onCancel={handleCancel}
          onSubmit={handleSubmit}
          flow={flow}
        />
      )}

      {/* Painel principal */}
      <BotList
        bots={bots}
        loading={loading}
        error={error}
        onRetry={fetchData}
        onCreate={() => setShowForm(true)}
        onEdit={handleEdit}
        onDelete={deleteBot}
      />
    </div>
  );
}
