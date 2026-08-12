import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import { botsService } from "@/services/bots";

const EMPTY_FORM = { name: "", system_prompt: "", instance_id: "", mode: "ai" };

export function useBotForm({ onSaved, onEnterEdit, onExitEdit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const promptRef = useRef(null);

  useEffect(() => {
    if (promptRef.current) {
      promptRef.current.style.height = "auto";
      promptRef.current.style.height = `${promptRef.current.scrollHeight}px`;
    }
  }, [form.system_prompt]);

  async function handleEdit(bot) {
    setEditing(bot.id);
    setShowForm(true);
    onEnterEdit?.(bot.id);

    if (bot.system_prompt !== undefined) {
      setForm({
        name: bot.name,
        system_prompt: bot.system_prompt,
        instance_id: bot.instance_id,
        mode: bot.mode,
      });
      return;
    }

    try {
      const { data } = await botsService.get(bot.id);
      setForm({
        name: data.name,
        system_prompt: data.system_prompt,
        instance_id: data.instance_id,
        mode: data.mode,
      });
    } catch (err) {
      toast.error("Erro ao carregar dados do bot");
      handleCancel();
    }
  }

  function handleCancel() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setShowForm(false);
    onExitEdit?.();
  }

  async function handleSubmit() {
    if (!form.name.trim()) return toast.error("Digite um nome para o bot");
    if (!editing && !form.instance_id)
      return toast.error("Selecione uma instância");
    if (!form.system_prompt.trim())
      return toast.error("Digite o prompt do bot");

    setSubmitting(true);
    try {
      if (editing) {
        await botsService.update(editing, {
          name: form.name,
          system_prompt: form.system_prompt,
          mode: form.mode,
        });
        toast.success("Bot atualizado!");
        handleCancel();
        await onSaved?.();
      } else {
        const { data } = await botsService.create(form);
        toast.success(
          "Bot criado! Agora você já pode configurar um fluxo de atendimento, se quiser.",
        );
        await onSaved?.();
        handleEdit({
          id: data.botId,
          name: form.name,
          system_prompt: form.system_prompt,
          instance_id: form.instance_id,
          mode: form.mode,
        });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao salvar bot");
    } finally {
      setSubmitting(false);
    }
  }

  return {
    form,
    setForm,
    editing,
    submitting,
    showForm,
    setShowForm,
    promptRef,
    handleEdit,
    handleCancel,
    handleSubmit,
  };
}
