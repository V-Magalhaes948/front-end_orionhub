import { Plus, Trash2, Pencil, Bot, Zap, Hand } from "lucide-react";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";

const MODE_CONFIG = {
  ai: {
    label: "Modo IA",
    icon: Zap,
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.1)",
  },
  manual: {
    label: "Modo Manual",
    icon: Hand,
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.1)",
  },
};

function BotSkeleton() {
  return (
    <div
      className="flex items-center gap-4 px-4 py-4 animate-pulse"
      style={{ borderBottom: "1px solid var(--color-surface-border)" }}
    >
      <div
        className="size-10 rounded-xl shrink-0"
        style={{ background: "var(--color-surface-border)" }}
      />
      <div className="flex flex-col gap-2 flex-1">
        <div
          className="h-3 w-1/4 rounded-full"
          style={{ background: "var(--color-surface-border)" }}
        />
        <div
          className="h-2.5 w-1/3 rounded-full"
          style={{ background: "var(--color-surface-border)" }}
        />
      </div>
      <div className="flex gap-2">
        <div
          className="h-8 w-8 rounded-lg"
          style={{ background: "var(--color-surface-border)" }}
        />
        <div
          className="h-8 w-8 rounded-lg"
          style={{ background: "var(--color-surface-border)" }}
        />
      </div>
    </div>
  );
}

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

export function BotList({
  bots,
  loading,
  error,
  onRetry,
  onCreate,
  onEdit,
  onDelete,
}) {
  return (
    <div
      className="flex flex-col flex-1 overflow-hidden"
      style={{
        borderRadius: 12,
        border: "1px solid var(--color-surface-border)",
        background: "var(--color-surface-raised)",
      }}
    >
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex flex-col">
            {[1, 2, 3].map((i) => (
              <BotSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="p-6">
            <ErrorState onRetry={onRetry} />
          </div>
        ) : bots.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon={Bot}
              title="Nenhum bot criado"
              description="Crie seu primeiro bot para automatizar atendimentos no WhatsApp com inteligência artificial."
              action={
                <button
                  onClick={onCreate}
                  style={{ ...actionBtn(true), gap: 6 }}
                >
                  <Plus className="size-3.5" /> Criar bot
                </button>
              }
            />
          </div>
        ) : (
          <div className="flex flex-col">
            {bots.map((bot, i) => {
              const mode = MODE_CONFIG[bot.mode] ?? MODE_CONFIG.ai;
              const ModeIcon = mode.icon;
              return (
                <div
                  key={bot.id}
                  className="flex items-center gap-4 px-4 py-4"
                  style={{
                    borderBottom:
                      i < bots.length - 1
                        ? "1px solid var(--color-surface-border)"
                        : "none",
                  }}
                >
                  <div
                    className="flex size-10 items-center justify-center rounded-xl shrink-0"
                    style={{ background: "rgba(124,58,237,0.1)" }}
                  >
                    <Bot className="size-4" style={{ color: "#A855F7" }} />
                  </div>

                  <div className="flex flex-col flex-1 min-w-0">
                    <span
                      className="text-sm font-semibold truncate"
                      style={{
                        color: "var(--color-text-primary)",
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}
                    >
                      {bot.name}
                    </span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <ModeIcon
                        className="size-3"
                        style={{ color: mode.color }}
                      />
                      <span className="text-xs" style={{ color: mode.color }}>
                        {mode.label}
                      </span>
                      {bot.instance?.instance_id && (
                        <>
                          <span
                            className="text-xs"
                            style={{
                              color: "var(--color-surface-border-deep)",
                            }}
                          >
                            ·
                          </span>
                          <span
                            className="text-xs"
                            style={{ color: "var(--color-text-ghost)" }}
                          >
                            {bot.instance.instance.name}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => onEdit(bot)}
                      title="Editar bot"
                      className="flex items-center justify-center size-8 rounded-lg transition-colors"
                      style={{
                        border: "none",
                        background: "transparent",
                        color: "var(--color-text-ghost)",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#A855F7";
                        e.currentTarget.style.background =
                          "rgba(124,58,237,0.08)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "var(--color-text-ghost)";
                        e.currentTarget.style.background = "transparent";
                      }}
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      onClick={() => onDelete(bot.id)}
                      title="Remover bot"
                      className="flex items-center justify-center size-8 rounded-lg transition-colors"
                      style={{
                        border: "none",
                        background: "transparent",
                        color: "var(--color-text-ghost)",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#f87171";
                        e.currentTarget.style.background =
                          "rgba(248,113,113,0.08)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "var(--color-text-ghost)";
                        e.currentTarget.style.background = "transparent";
                      }}
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
