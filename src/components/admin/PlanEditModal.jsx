import { useState, useMemo } from "react";
import { Check } from "lucide-react";
import { usePlans } from "../../hooks/plans/usePlans";
import { usePlanAddons } from "../../hooks/plans/usePlanAddons";

function formatPrice(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function PlanEditModal({ user, onClose, onConfirm }) {
  const { plans, loading: loadingPlans } = usePlans();
  const [planId, setPlanId] = useState(user.plan_id || "");
  const [addonId, setAddonId] = useState(user.addon_id || null);
  const [durationDays, setDurationDays] = useState(0);
  const [addonDurationDays, setAddonDurationDays] = useState(0);
  const [saving, setSaving] = useState(false);

  const { addons, loading: loadingAddons } = usePlanAddons(planId);

  const selectedPlan = plans.find((p) => p.id === planId);
  const selectedAddon = addons.find((a) => a.addon_id === addonId);

  const total = useMemo(() => {
    const planPrice = selectedPlan ? Number(selectedPlan.price) : 0;
    const addonPrice = selectedAddon ? Number(selectedAddon.price) : 0;
    return planPrice + addonPrice;
  }, [selectedPlan, selectedAddon]);

  function handleSelectPlan(id) {
    setPlanId(id);
    setAddonId(null); // addon depende do plano — troca de plano reseta a escolha
  }

  const handleConfirm = async () => {
    console.log("[DEBUG modal] enviando:", {
      planId,
      addonId,
      durationDays,
      addonDurationDays,
    });
    setSaving(true);
    try {
      await onConfirm(planId, durationDays, addonId, addonDurationDays);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0F0F16]/90 backdrop-blur-xl shadow-2xl shadow-violet-950/20 max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-white/5">
          <h3 className="text-lg font-semibold text-white">Atualizar plano</h3>
          <p className="text-sm text-zinc-400 mt-0.5">
            {user.name} · {user.email}
          </p>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {/* Planos */}
          <span className="block text-xs font-medium text-zinc-500 uppercase tracking-wide mb-2">
            Plano
          </span>

          {loadingPlans ? (
            <p className="text-sm text-zinc-500 py-4">Carregando planos...</p>
          ) : (
            <div className="flex flex-col gap-2">
              {plans.map((p) => {
                const active = planId === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleSelectPlan(p.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                      active
                        ? "border-violet-500 bg-violet-500/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex items-center justify-center size-5 rounded-full border shrink-0 ${
                          active
                            ? "border-violet-400 bg-violet-500"
                            : "border-white/20"
                        }`}
                      >
                        {active && <Check size={12} className="text-white" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">
                          {p.name}
                        </p>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          {p.max_instances} instância
                          {p.max_instances !== 1 ? "s" : ""} · {p.max_products}{" "}
                          produtos ·{" "}
                          {p.max_messages_per_month.toLocaleString("pt-BR")}{" "}
                          msgs/mês
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-mono text-zinc-300 shrink-0 ml-3">
                      {formatPrice(p.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Addons — só aparece com plano selecionado */}
          {planId && !user.is_admin && (
            <div className="mt-6">
              <span className="block text-xs font-medium text-zinc-500 uppercase tracking-wide mb-2">
                Pacote adicional
              </span>

              {loadingAddons ? (
                <p className="text-sm text-zinc-500 py-2">
                  Carregando pacotes...
                </p>
              ) : addons.length === 0 ? (
                <p className="text-sm text-zinc-500 py-2">
                  Este plano já não oferece pacotes adicionais.
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setAddonId(null)}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 text-left transition-colors ${
                      !addonId
                        ? "border-violet-500 bg-violet-500/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20"
                    }`}
                  >
                    <div
                      className={`flex items-center justify-center size-5 rounded-full border shrink-0 ${
                        !addonId
                          ? "border-violet-400 bg-violet-500"
                          : "border-white/20"
                      }`}
                    >
                      {!addonId && <Check size={12} className="text-white" />}
                    </div>
                    <span className="text-sm text-zinc-300">Nenhum</span>
                  </button>

                  {addons.map((pa) => {
                    const active = addonId === pa.addon_id;
                    return (
                      <button
                        key={pa.id}
                        onClick={() => setAddonId(pa.addon_id)}
                        className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-colors ${
                          active
                            ? "border-violet-500 bg-violet-500/10"
                            : "border-white/10 bg-white/[0.02] hover:border-white/20"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex items-center justify-center size-5 rounded-full border shrink-0 ${
                              active
                                ? "border-violet-400 bg-violet-500"
                                : "border-white/20"
                            }`}
                          >
                            {active && (
                              <Check size={12} className="text-white" />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">
                              {pa.addon.name}
                            </p>
                            <p className="text-xs text-zinc-500 mt-0.5">
                              +{pa.addon.extra_products} produtos
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-mono text-zinc-300 shrink-0 ml-3">
                          +{formatPrice(pa.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* NOVO: input de dias do addon — só aparece com um addon selecionado */}
              {addonId && (
                <div className="mt-3">
                  <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wide mb-2">
                    Dias a adicionar ao addon
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={addonDurationDays}
                    onChange={(e) =>
                      setAddonDurationDays(Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-violet-500"
                  />
                  <p className="text-xs text-zinc-600 mt-1.5">
                    0 = não altera a expiração atual do addon (se já for o mesmo
                    já atribuído).
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Duração */}
          <div className="mt-6">
            <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wide mb-2">
              Dias a adicionar ao plano
            </label>
            <input
              type="number"
              min={0}
              value={durationDays}
              onChange={(e) => setDurationDays(Number(e.target.value))}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-violet-500"
            />
            <p className="text-xs text-zinc-600 mt-1.5">
              0 = não altera a expiração atual do plano. Somado à data de
              expiração existente, se ainda ativa.
            </p>
          </div>
        </div>

        {/* Footer fixo com total + ações */}
        <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between">
          <div>
            <p className="text-xs text-zinc-500">Total mensal</p>
            <p className="text-lg font-mono font-semibold text-white">
              {formatPrice(total)}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-zinc-400 hover:text-white"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirm}
              disabled={saving || !planId}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 text-white hover:opacity-90 disabled:opacity-50"
            >
              {saving ? "Salvando..." : "Confirmar"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
