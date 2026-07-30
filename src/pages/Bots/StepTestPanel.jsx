import { useState } from "react";
import { toast } from "sonner";
import { Play, Loader2, Check, Info } from "lucide-react";
import { flowsService } from "@/services/flows";

export function StepTestPanel({
  botId,
  step,
  nextStepContent,
  testCount,
  onTestCountChange,
  hasFlow,
}) {
  const [open, setOpen] = useState(false);
  const [userMessage, setUserMessage] = useState("");
  const [testing, setTesting] = useState(false);
  const [result, setResult] = useState(null);
  const limitReached = testCount >= 5;

  async function handleTest() {
    if (!step.content.trim() || !step.completion_criteria.trim()) {
      return toast.error(
        'Preencha "o que fazer" e "quando termina" antes de testar',
      );
    }
    if (!userMessage.trim()) {
      return toast.error("Digite uma mensagem de cliente para simular");
    }

    if (limitReached) {
      return toast.error("Limite de 5 testes por fluxo atingido");
    }

    setTesting(true);
    setResult(null);
    try {
      const { data } = await flowsService.testStep(botId, {
        content: step.content,
        completion_criteria: step.completion_criteria,
        closes_conversation: step.closes_conversation,
        next_step_content: step.closes_conversation ? null : nextStepContent,
        user_message: userMessage,
        history: [],
      });
      setResult(data);
      onTestCountChange(data.test_count);
    } catch (err) {
      if (err.response?.status === 429) {
        onTestCountChange(err.response.data.test_count ?? 5);
      }
      toast.error(err.response?.data?.message || "Erro ao testar etapa");
    } finally {
      setTesting(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => hasFlow && setOpen(!open)}
        disabled={!hasFlow}
        className="flex items-center gap-1.5 self-start transition-colors"
        style={{
          height: 26,
          padding: "0 10px",
          borderRadius: 6,
          border: open
            ? "1px solid rgba(124,58,237,0.5)"
            : "1px solid var(--color-surface-border)",
          background: open ? "rgba(124,58,237,0.06)" : "transparent",
          color: !hasFlow
            ? "var(--color-text-ghost)"
            : open
              ? "#A855F7"
              : "var(--color-text-ghost)",
          fontSize: 11,
          fontWeight: 500,
          cursor: hasFlow ? "pointer" : "not-allowed",
          opacity: hasFlow ? 1 : 0.5,
        }}
        onMouseEnter={(e) => {
          if (hasFlow && !open) e.currentTarget.style.color = "#A855F7";
        }}
        onMouseLeave={(e) => {
          if (hasFlow && !open)
            e.currentTarget.style.color = "var(--color-text-ghost)";
        }}
        title={!hasFlow ? "Salve o fluxo antes de testar as etapas" : undefined}
      >
        <Play className="size-3" /> {open ? "Fechar teste" : "Testar etapa"}
      </button>
      <span style={{ fontSize: 10.5, color: "var(--color-text-ghost)" }}>
        {hasFlow
          ? `${testCount}/5 testes usados`
          : "Salve o fluxo para liberar o teste de etapas"}
      </span>

      {open && (
        <div
          className="flex flex-col gap-2 p-3 rounded-lg"
          style={{
            background: "var(--color-surface-base)",
            border: "1px dashed var(--color-surface-border)",
          }}
        >
          <div className="flex gap-2">
            <input
              placeholder="Simule uma mensagem do cliente..."
              value={userMessage}
              onChange={(e) => setUserMessage(e.target.value)}
              style={{
                flex: 1,
                height: 32,
                borderRadius: 6,
                padding: "0 10px",
                fontSize: 12,
                border: "1px solid var(--color-surface-border)",
                background: "var(--color-surface-raised)",
                color: "var(--color-text-primary)",
                outline: "none",
                transition: "border-color 0.15s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
              onBlur={(e) =>
                (e.target.style.borderColor = "var(--color-surface-border)")
              }
              onKeyDown={(e) => e.key === "Enter" && handleTest()}
            />
            <button
              type="button"
              onClick={handleTest}
              disabled={testing || limitReached}
              className="flex items-center justify-center gap-1.5 shrink-0"
              style={{
                height: 32,
                padding: "0 12px",
                borderRadius: 6,
                fontSize: 12,
                fontWeight: 600,
                border: "none",
                background: "linear-gradient(135deg, #6366F1, #7C3AED)",
                color: "#fff",
                cursor: "pointer",
                opacity: testing || limitReached ? 0.5 : 1,
              }}
            >
              {testing ? (
                <Loader2 className="size-3 animate-spin" />
              ) : (
                <Play className="size-3" />
              )}
              {testing ? "Testando..." : "Executar"}
            </button>
          </div>

          {result && (
            <div
              className="flex flex-col gap-1.5 p-2.5 rounded-md"
              style={{
                background: "var(--color-surface-raised)",
                border: "1px solid var(--color-surface-border)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{ fontSize: 10, color: "var(--color-text-ghost)" }}
                >
                  Resposta simulada
                </span>
                <span
                  className="flex items-center gap-1 rounded-full px-2 py-0.5"
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    color: result.step_completed ? "#4ADE80" : "#FBBF24",
                    background: result.step_completed
                      ? "rgba(74,222,128,0.1)"
                      : "rgba(251,191,36,0.1)",
                  }}
                >
                  {result.step_completed ? (
                    <Check className="size-2.5" />
                  ) : (
                    <Info className="size-2.5" />
                  )}
                  {result.step_completed
                    ? "Etapa concluída"
                    : "Etapa não concluída"}
                </span>
              </div>
              <p style={{ fontSize: 12.5, color: "var(--color-text-primary)" }}>
                {result.reply}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
