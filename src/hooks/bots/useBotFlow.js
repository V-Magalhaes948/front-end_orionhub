import { useState } from "react";
import { toast } from "sonner";
import { flowsService } from "@/services/flows";

const EMPTY_STEP = () => ({
  content: "",
  completion_criteria: "",
  closes_conversation: false,
  hands_off_to_human: false,
});

export function useBotFlow() {
  const [flowSteps, setFlowSteps] = useState([]);
  const [includeCatalog, setIncludeCatalog] = useState(false);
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
        setIncludeCatalog(data.include_catalog ?? false);
        setFlowSteps(
          data.steps
            .slice()
            .sort((a, b) => a.order - b.order)
            .map((s) => ({
              id: s.id,
              content: s.content,
              completion_criteria: s.completion_criteria ?? "",
              closes_conversation: s.closes_conversation ?? false,
              hands_off_to_human: s.hands_off_to_human ?? false,
            })),
        );
      } else {
        setHasFlow(false);
        setTestCount(0);
        setIncludeCatalog(false);
        setFlowSteps([EMPTY_STEP()]);
      }
    } catch {
      toast.error("Erro ao carregar fluxo do bot");
      setHasFlow(false);
      setIncludeCatalog(false);
      setFlowSteps([EMPTY_STEP()]);
    } finally {
      setFlowLoading(false);
    }
  }

  function resetFlow() {
    setFlowSteps([]);
    setHasFlow(false);
    setTestCount(0);
    setIncludeCatalog(false);
  }

  function addFlowStep() {
    setFlowSteps((prev) => [...prev, EMPTY_STEP()]);
  }

  function removeFlowStep(index) {
    setFlowSteps((prev) => prev.filter((_, i) => i !== index));
  }

  function updateFlowStepField(index, field, value) {
    setFlowSteps((prev) =>
      prev.map((s, i) => {
        if (i !== index) return s;
        const updated = { ...s, [field]: value };
        if (field === "closes_conversation" && value) {
          updated.hands_off_to_human = false;
        }
        if (field === "hands_off_to_human" && value) {
          updated.closes_conversation = false;
        }
        return updated;
      }),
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
      const payload = { steps: cleanSteps, include_catalog: includeCatalog };

      if (hasFlow) {
        await flowsService.update(botId, payload);
        toast.success("Fluxo atualizado!");
      } else {
        await flowsService.store(botId, payload);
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
      setIncludeCatalog(false);
      setFlowSteps([EMPTY_STEP()]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao remover fluxo");
    }
  }

  return {
    flowSteps,
    includeCatalog,
    setIncludeCatalog,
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
