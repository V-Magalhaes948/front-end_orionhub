import { X } from "lucide-react";
import { DropdownSelect } from "@/components/ui/dropdownSelection";
import { SystemPromptEditor } from "@/components/ui/SystemPromptEditor";
import { FlowStepEditor } from "./FlowStepEditor";

const MODE_OPTIONS = [
  { value: "ai", label: "IA (automático)" },
  { value: "manual", label: "Manual" },
];

const fieldLabel = {
  fontSize: 11,
  fontWeight: 500,
  color: "var(--color-text-dim)",
  letterSpacing: "0.2px",
  marginBottom: 6,
  display: "block",
};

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

export function BotForm({
  form,
  setForm,
  editing,
  submitting,
  instances,
  onCancel,
  onSubmit,
  flow,
}) {
  return (
    <div
      className="flex flex-col gap-4 p-5 rounded-xl"
      style={{
        border: "1px solid rgba(124,58,237,0.2)",
        background: "var(--color-surface-raised)",
      }}
    >
      <div className="flex items-center justify-between">
        <p
          className="text-sm font-semibold"
          style={{
            color: "var(--color-text-primary)",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          {editing ? "Editar bot" : "Novo bot"}
        </p>
        <button
          onClick={onCancel}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--color-text-ghost)",
            display: "flex",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "var(--color-text-primary)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--color-text-ghost)")
          }
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label style={fieldLabel}>Nome do bot</label>
          <input
            placeholder="ex: Suporte Técnico"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{
              height: 36,
              borderRadius: 8,
              padding: "0 12px",
              fontSize: 13,
              border: "1px solid var(--color-surface-border)",
              background: "var(--color-surface-base)",
              color: "var(--color-text-primary)",
              outline: "none",
              transition: "border-color 0.15s",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
            onBlur={(e) =>
              (e.target.style.borderColor = "var(--color-surface-border)")
            }
          />
        </div>

        <div className="flex flex-col">
          <label style={fieldLabel}>Modo</label>
          <DropdownSelect
            value={form.mode}
            onChange={(val) => setForm({ ...form, mode: val })}
            options={MODE_OPTIONS}
            placeholder="Selecione o modo"
          />
        </div>

        {!editing && (
          <div className="flex flex-col col-span-2">
            <label style={fieldLabel}>Instância</label>
            <DropdownSelect
              value={form.instance_id}
              onChange={(val) => setForm({ ...form, instance_id: val })}
              options={instances}
              placeholder="Selecione uma instância"
            />
            {instances.length === 0 && (
              <span style={{ fontSize: 11, color: "#FBBF24", marginTop: 4 }}>
                Nenhuma instância conectada. Conecte uma instância primeiro.
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <label style={fieldLabel}>Prompt do sistema</label>
        <SystemPromptEditor
          value={form.system_prompt}
          onChange={(md) => setForm({ ...form, system_prompt: md })}
        />
      </div>
      <div className="flex gap-2 justify-end pt-1">
        <button onClick={onCancel} style={actionBtn(false)}>
          {editing ? "Fechar" : "Cancelar"}
        </button>
        <button
          onClick={onSubmit}
          disabled={submitting}
          style={{ ...actionBtn(true), opacity: submitting ? 0.7 : 1 }}
        >
          {submitting ? "Salvando..." : editing ? "Atualizar bot" : "Criar bot"}
        </button>
      </div>

      {/* Fluxo de atendimento — só disponível com o bot já criado */}
      {editing && (
        <FlowStepEditor
          botId={editing}
          steps={flow.flowSteps}
          loading={flow.flowLoading}
          saving={flow.savingFlow}
          hasFlow={flow.hasFlow}
          includeCatalog={flow.includeCatalog}
          onIncludeCatalogChange={flow.setIncludeCatalog}
          testCount={flow.testCount}
          onTestCountChange={flow.setTestCount}
          onChangeStepField={flow.updateFlowStepField}
          onAddStep={flow.addFlowStep}
          onRemoveStep={flow.removeFlowStep}
          onMoveStep={flow.moveFlowStep}
          onSave={() => flow.handleSaveFlow(editing)}
          onDelete={() => flow.handleDeleteFlow(editing)}
        />
      )}
    </div>
  );
}
