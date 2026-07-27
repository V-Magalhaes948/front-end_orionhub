import { useState } from "react";
import { toast } from "sonner";
import { flowsService } from "@/services/flows";

const EMPTY_STEP = () => ({
  content: "",
  completion_criteria: "",
  closes_conversation: false,
  include_catalog: false,
});

export function useBotFlow() {
  const [flowSteps, setFlowSteps] = useState([]);
  const [flowLoading, setFlowLoading] = useState(false);
  const [savingFlow, setSavingFlow] = useState(false);
  const [hasFlow, setHasFlow] = useState(false);
  const [testCount, setTestCount] = useState(0);

  async function loadFlow(botId) {
    setFlowLoading(true);
    try {
      const { data } = await flowsService.show(botId);
      if (data) {
        setHasFlow(true);
        setTestCount(data.test_count ?? 0);
        setFlowSteps(
          data.steps
            .slice()
            .sort((a, b) => a.order - b.order)
            .map((s) => ({
              id: s.id,
              content: s.content,
              completion_criteria: s.completion_criteria ?? "",
              closes_conversation: s.closes_conversation ?? false,
              include_catalog: s.include_catalog ?? false,
            })),
        );
      } else {
        setHasFlow(false);
        setTestCount(0);
        setFlowSteps([EMPTY_STEP()]);
      }
    } catch {
      toast.error("Erro ao carregar fluxo do bot");
      setHasFlow(false);
      setFlowSteps([EMPTY_STEP()]);
    } finally {
      setFlowLoading(false);
    }
  }

  function resetFlow() {
    setFlowSteps([]);
    setHasFlow(false);
    setTestCount(0);
  }

  function addFlowStep() {
    setFlowSteps((prev) => [...prev, EMPTY_STEP()]);
  }

  function removeFlowStep(index) {
    setFlowSteps((prev) => prev.filter((_, i) => i !== index));
  }

  function updateFlowStepField(index, field, value) {
    setFlowSteps((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: value } : s)),
    );
  }

  function moveFlowStep(index, direction) {
    setFlowSteps((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  async function handleSaveFlow(botId) {
    const cleanSteps = flowSteps
      .map((s) => ({
        ...s,
        content: s.content.trim(),
        completion_criteria: s.completion_criteria.trim(),
      }))
      .filter((s) => s.content);

    if (cleanSteps.length === 0) {
      return toast.error("Adicione ao menos uma etapa com conteúdo");
    }

    const missingCriteria = cleanSteps.find((s) => !s.completion_criteria);
    if (missingCriteria) {
      return toast.error(
        'Toda etapa precisa do campo "Quando essa etapa termina" preenchido',
      );
    }

    setSavingFlow(true);
    try {
      if (hasFlow) {
        await flowsService.update(botId, cleanSteps);
        toast.success("Fluxo atualizado!");
      } else {
        await flowsService.store(botId, cleanSteps);
        toast.success("Fluxo criado!");
        setHasFlow(true);
      }
      setFlowSteps(cleanSteps);
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao salvar fluxo");
    } finally {
      setSavingFlow(false);
    }
  }

  async function handleDeleteFlow(botId) {
    if (
      !window.confirm(
        "Remover o fluxo deste bot? Essa ação não pode ser desfeita.",
      )
    )
      return;

    try {
      await flowsService.destroy(botId);
      toast.success("Fluxo removido");
      setHasFlow(false);
      setFlowSteps([EMPTY_STEP()]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao remover fluxo");
    }
  }

  return {
    flowSteps,
    flowLoading,
    savingFlow,
    hasFlow,
    testCount,
    setTestCount,
    loadFlow,
    resetFlow,
    addFlowStep,
    removeFlowStep,
    updateFlowStepField,
    moveFlowStep,
    handleSaveFlow,
    handleDeleteFlow,
  };
}
