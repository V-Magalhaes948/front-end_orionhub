import { Fragment } from "react";
import {
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Check,
  X,
  GitBranch,
  Loader2,
  Info,
  StopCircle,
  Package,
} from "lucide-react";
import { StepTestPanel } from "./StepTestPanel";
import { StepTag } from "./StepTag";

export function FlowStepEditor({
  botId,
  steps,
  loading,
  saving,
  hasFlow,
  testCount,
  onTestCountChange,
  onChangeStepField,
  onAddStep,
  onRemoveStep,
  onMoveStep,
  onSave,
  onDelete,
}) {
  const textareaStyle = {
    width: "100%",
    borderRadius: 8,
    padding: "8px 12px",
    fontSize: 13,
    border: "1px solid var(--color-surface-border)",
    background: "var(--color-surface-base)",
    color: "var(--color-text-primary)",
    outline: "none",
    resize: "vertical",
    fontFamily: "inherit",
    transition: "border-color 0.15s",
  };

  return (
    <div
      className="flex flex-col gap-3 pt-4 mt-1"
      style={{ borderTop: "1px solid var(--color-surface-border)" }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GitBranch className="size-3.5" style={{ color: "#A855F7" }} />
          <div>
            <p
              className="text-sm font-semibold"
              style={{
                color: "var(--color-text-primary)",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              Fluxo de atendimento
            </p>
            <p
              className="text-xs mt-0.5"
              style={{ color: "var(--color-text-ghost)" }}
            >
              Etapas sequenciais que o bot segue antes de responder livremente
            </p>
          </div>
        </div>
        {hasFlow && (
          <button
            type="button"
            onClick={onDelete}
            className="flex items-center h-7 px-2.5 rounded-md text-xs font-medium transition-colors shrink-0"
            style={{
              border: "1px solid var(--color-surface-border)",
              color: "var(--color-text-muted)",
              background: "transparent",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#f87171";
              e.currentTarget.style.color = "#f87171";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--color-surface-border)";
              e.currentTarget.style.color = "var(--color-text-muted)";
            }}
          >
            <Trash2 className="size-3 mr-1" /> Remover fluxo
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex flex-col gap-2">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="h-16 rounded-lg animate-pulse"
              style={{ background: "var(--color-surface-border)" }}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col">
          {steps.map((step, index) => (
            <Fragment key={step.id ?? index}>
              <div
                className="flex flex-col gap-3 p-4 rounded-xl transition-shadow focus-within:shadow-[0_0_0_1px_rgba(124,58,237,0.45)]"
                style={{
                  border: "1px solid var(--color-surface-border)",
                  background: "var(--color-surface-raised)",
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex items-center justify-center size-7 rounded-full shrink-0 text-[12px] font-semibold"
                    style={{
                      background: "rgba(124,58,237,0.12)",
                      color: "#A855F7",
                      border: "1px solid rgba(124,58,237,0.25)",
                    }}
                  >
                    {index + 1}
                  </div>

                  <div className="flex flex-col gap-3 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: "var(--color-text-dim)",
                          letterSpacing: "0.2px",
                        }}
                      >
                        Etapa {index + 1}
                      </span>
                      <StepTag
                        isFirst={index === 0}
                        closesConversation={step.closes_conversation}
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          fontSize: 10.5,
                          fontWeight: 500,
                          color: "var(--color-text-dim)",
                          marginBottom: 4,
                          display: "block",
                        }}
                      >
                        O que o bot deve fazer nessa etapa
                      </label>
                      <textarea
                        placeholder="ex: Pergunte o nome do cliente e confirme antes de avançar"
                        value={step.content}
                        onChange={(e) =>
                          onChangeStepField(index, "content", e.target.value)
                        }
                        style={{ ...textareaStyle, minHeight: 56 }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "#7C3AED")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor =
                            "var(--color-surface-border)")
                        }
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          fontSize: 10.5,
                          fontWeight: 500,
                          color: "var(--color-text-dim)",
                          marginBottom: 4,
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        Quando essa etapa termina
                        <span title="Campo obrigatório. Sem isso o bot não sabe quando avançar para a próxima etapa.">
                          <Info
                            className="size-2.5"
                            style={{ color: "var(--color-text-ghost)" }}
                          />
                        </span>
                      </label>
                      <textarea
                        placeholder="ex: Quando o cliente responder ou indicar o motivo do contato, mesmo que a resposta seja curta"
                        value={step.completion_criteria}
                        onChange={(e) =>
                          onChangeStepField(
                            index,
                            "completion_criteria",
                            e.target.value,
                          )
                        }
                        style={{ ...textareaStyle, minHeight: 44 }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "#7C3AED")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor =
                            "var(--color-surface-border)")
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          onChangeStepField(
                            index,
                            "closes_conversation",
                            !step.closes_conversation,
                          )
                        }
                        className="flex items-center gap-1.5"
                        style={{
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          padding: 0,
                        }}
                      >
                        <span
                          style={{
                            position: "relative",
                            width: 34,
                            height: 19,
                            borderRadius: 999,
                            background: step.closes_conversation
                              ? "#7C3AED"
                              : "var(--color-surface-border)",
                            transition: "background 0.15s",
                            display: "inline-block",
                          }}
                        >
                          <span
                            style={{
                              position: "absolute",
                              top: 2,
                              left: step.closes_conversation ? 17 : 2,
                              width: 15,
                              height: 15,
                              borderRadius: "50%",
                              background: "#fff",
                              transition: "left 0.15s",
                              boxShadow: "0 1px 2px rgba(0,0,0,0.3)",
                            }}
                          />
                        </span>
                        <span
                          className="flex items-center gap-1"
                          style={{
                            fontSize: 11.5,
                            color: step.closes_conversation
                              ? "#A855F7"
                              : "var(--color-text-ghost)",
                            fontWeight: step.closes_conversation ? 600 : 400,
                          }}
                        >
                          <StopCircle className="size-3" />
                          Encerrar conversa após esta etapa
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          onChangeStepField(
                            index,
                            "include_catalog",
                            !step.include_catalog,
                          )
                        }
                        className="flex items-center gap-1.5"
                        style={{
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          padding: 0,
                        }}
                      >
                        <span
                          style={{
                            position: "relative",
                            width: 34,
                            height: 19,
                            borderRadius: 999,
                            background: step.include_catalog
                              ? "#7C3AED"
                              : "var(--color-surface-border)",
                            transition: "background 0.15s",
                            display: "inline-block",
                          }}
                        >
                          <span
                            style={{
                              position: "absolute",
                              top: 2,
                              left: step.include_catalog ? 17 : 2,
                              width: 15,
                              height: 15,
                              borderRadius: "50%",
                              background: "#fff",
                              transition: "left 0.15s",
                              boxShadow: "0 1px 2px rgba(0,0,0,0.3)",
                            }}
                          />
                        </span>
                        <span
                          className="flex items-center gap-1"
                          style={{
                            fontSize: 11.5,
                            color: step.include_catalog
                              ? "#A855F7"
                              : "var(--color-text-ghost)",
                            fontWeight: step.include_catalog ? 600 : 400,
                          }}
                        >
                          <Package className="size-3" />
                          Incluir catálogo de produtos nesta etapa
                        </span>
                      </button>
                    </div>

                    <StepTestPanel
                      botId={botId}
                      step={step}
                      nextStepContent={steps[index + 1]?.content ?? null}
                      testCount={testCount}
                      onTestCountChange={onTestCountChange}
                      hasFlow={hasFlow}
                    />
                  </div>

                  <div className="flex flex-col gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onMoveStep(index, -1)}
                      disabled={index === 0}
                      title="Mover para cima"
                      className="flex items-center justify-center size-6 rounded transition-colors"
                      style={{
                        border: "1px solid var(--color-surface-border)",
                        background: "transparent",
                        color: "var(--color-text-ghost)",
                        cursor: index === 0 ? "default" : "pointer",
                        opacity: index === 0 ? 0.4 : 1,
                      }}
                    >
                      <ChevronUp className="size-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onMoveStep(index, 1)}
                      disabled={index === steps.length - 1}
                      title="Mover para baixo"
                      className="flex items-center justify-center size-6 rounded transition-colors"
                      style={{
                        border: "1px solid var(--color-surface-border)",
                        background: "transparent",
                        color: "var(--color-text-ghost)",
                        cursor:
                          index === steps.length - 1 ? "default" : "pointer",
                        opacity: index === steps.length - 1 ? 0.4 : 1,
                      }}
                    >
                      <ChevronDown className="size-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveStep(index)}
                      title="Remover etapa"
                      className="flex items-center justify-center size-6 rounded transition-colors"
                      style={{
                        border: "1px solid var(--color-surface-border)",
                        background: "transparent",
                        color: "var(--color-text-ghost)",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = "#f87171")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color =
                          "var(--color-text-ghost)")
                      }
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="flex" style={{ marginLeft: 17 }}>
                  <div
                    style={{
                      width: 2,
                      height: 14,
                      background: "var(--color-surface-border)",
                    }}
                  />
                </div>
              )}
            </Fragment>
          ))}

          <button
            type="button"
            onClick={onAddStep}
            className="flex items-center justify-center gap-1.5 h-8 rounded-lg text-xs font-medium transition-colors self-start px-3 mt-2"
            style={{
              border: "1px dashed var(--color-surface-border)",
              color: "var(--color-text-dim)",
              background: "transparent",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(124,58,237,0.4)";
              e.currentTarget.style.color = "#A855F7";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--color-surface-border)";
              e.currentTarget.style.color = "var(--color-text-dim)";
            }}
          >
            <Plus className="size-3.5" /> Adicionar etapa
          </button>
        </div>
      )}

      <div className="flex justify-end pt-1">
        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="flex items-center gap-1.5"
          style={{
            height: 32,
            padding: "0 16px",
            borderRadius: 8,
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            transition: "opacity 0.15s",
            background: "linear-gradient(135deg, #6366F1, #7C3AED)",
            color: "#fff",
            border: "none",
            opacity: saving ? 0.7 : 1,
          }}
        >
          {saving ? (
            <Loader2 className="size-3 animate-spin" />
          ) : (
            <Check className="size-3" />
          )}
          {saving ? "Salvando..." : hasFlow ? "Atualizar fluxo" : "Criar fluxo"}
        </button>
      </div>
    </div>
  );
}
