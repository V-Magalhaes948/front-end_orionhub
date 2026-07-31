import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";
import { conversationsService } from "@/services/conversations";
import { botsService } from "@/services/bots";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";
import {
  MessageSquare,
  X,
  ChevronRight,
  Bot,
  ChevronDown,
  Check,
  PlayCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const STATUS_CONFIG = {
  open: { label: "Aberta", bg: "rgba(34,197,94,0.08)", color: "#22c55e" },
  waiting: {
    label: "Aguardando você",
    bg: "rgba(245,158,11,0.1)",
    color: "#f59e0b",
  },
  closed: {
    label: "Encerrada",
    bg: "var(--color-surface-border)",
    color: "var(--color-text-ghost)",
  },
};

const STATUS_TABS = [
  { value: "open", label: "Abertas" },
  { value: "waiting", label: "Aguardando você" },
  { value: "closed", label: "Encerradas" },
  { value: "", label: "Todas" },
];

function ConversationSkeleton() {
  return (
    <div
      className="flex items-center gap-4 px-4 py-3 animate-pulse"
      style={{ borderBottom: "1px solid var(--color-surface-border)" }}
    >
      <div
        className="size-9 rounded-full shrink-0"
        style={{ background: "var(--color-surface-border)" }}
      />
      <div className="flex flex-col gap-1.5 flex-1">
        <div
          className="h-3 w-1/4 rounded-full"
          style={{ background: "var(--color-surface-border)" }}
        />
        <div
          className="h-2.5 w-1/3 rounded-full"
          style={{ background: "var(--color-surface-border)" }}
        />
      </div>
      <div
        className="h-5 w-14 rounded-full"
        style={{ background: "var(--color-surface-border)" }}
      />
    </div>
  );
}

function BotSelect({ bots, value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const selected = bots.find((b) => b.id === value);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 transition-colors"
        style={{
          fontSize: 12,
          color: "var(--color-text-dim)",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.color = "var(--color-text-secondary)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.color = "var(--color-text-dim)")
        }
      >
        <Bot className="size-3.5 shrink-0" />
        <span>{selected?.name || "Todos os bots"}</span>
        <ChevronDown
          className={cn("size-3 transition-transform", open && "rotate-180")}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 top-7 z-50 min-w-40 overflow-hidden"
          style={{
            borderRadius: 10,
            border: "1px solid var(--color-surface-border)",
            background: "var(--color-surface-raised)",
            boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
          }}
        >
          {[{ id: "", name: "Todos os bots" }, ...bots].map((b) => (
            <button
              key={b.id}
              onClick={() => {
                onChange(b.id);
                setOpen(false);
              }}
              className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left transition-colors"
              style={{
                fontSize: 12,
                border: "none",
                cursor: "pointer",
                color:
                  value === b.id ? "#A855F7" : "var(--color-text-secondary)",
                fontWeight: value === b.id ? 600 : 400,
                background: "transparent",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(124,58,237,0.06)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              {b.name}
              {value === b.id && (
                <Check
                  className="size-3 shrink-0"
                  style={{ color: "#A855F7" }}
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Conversations() {
  const navigate = useNavigate();
  const [conversations, setConversations] = useState([]);
  const [bots, setBots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState({ botId: "", status: "open" });

  async function fetchData() {
    try {
      const botsRes = await botsService.list();
      setBots(botsRes.data);
    } catch {
      toast.error("Erro ao carregar bots");
    }
  }

  async function fetchConversations() {
    setLoading(true);
    setError(false);
    try {
      const { data } = await conversationsService.list(
        filter.botId,
        filter.status,
      );
      setConversations(data);
    } catch {
      setError(true);
      toast.error("Erro ao carregar conversas");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);
  useEffect(() => {
    fetchConversations();
  }, [filter]);

  async function handleClose(id) {
    try {
      await conversationsService.close(id);
      toast.success("Conversa encerrada");
      setConversations((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: "closed" } : c)),
      );
    } catch {
      toast.error("Erro ao encerrar conversa");
    }
  }

  async function handleResume(id) {
    try {
      await conversationsService.resume(id);
      toast.success("Bot reativado nesta conversa");
      setConversations((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: "open" } : c)),
      );
    } catch {
      toast.error("Erro ao reativar o bot");
    }
  }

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
            Conversas
          </h1>
          <p
            className="text-xs mt-0.5"
            style={{ color: "var(--color-text-ghost)" }}
          >
            Acompanhe os atendimentos em andamento
          </p>
        </div>
        <span
          className="text-xs font-medium rounded-full px-3 py-1"
          style={{
            color: "var(--color-text-muted)",
            background: "var(--color-surface-raised)",
            border: "1px solid var(--color-surface-border)",
          }}
        >
          {loading ? "—" : conversations.length} conversa
          {conversations.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Painel */}
      <div
        className="flex flex-col flex-1 overflow-hidden"
        style={{
          borderRadius: 12,
          border: "1px solid var(--color-surface-border)",
          background: "var(--color-surface-raised)",
        }}
      >
        {/* Filtros */}
        <div
          className="flex items-center justify-between px-4 py-2.5 gap-4"
          style={{ borderBottom: "1px solid var(--color-surface-border)" }}
        >
          <div className="flex items-center gap-0.5">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setFilter({ ...filter, status: tab.value })}
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 500,
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.15s",
                  background:
                    filter.status === tab.value ? "#7C3AED" : "transparent",
                  color:
                    filter.status === tab.value
                      ? "#fff"
                      : "var(--color-text-dim)",
                }}
                onMouseEnter={(e) => {
                  if (filter.status !== tab.value)
                    e.currentTarget.style.color = "var(--color-text-secondary)";
                }}
                onMouseLeave={(e) => {
                  if (filter.status !== tab.value)
                    e.currentTarget.style.color = "var(--color-text-dim)";
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {bots.length > 0 && (
            <BotSelect
              bots={bots}
              value={filter.botId}
              onChange={(val) => setFilter({ ...filter, botId: val })}
            />
          )}
        </div>

        {/* Lista */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex flex-col">
              {[1, 2, 3, 4, 5].map((i) => (
                <ConversationSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="p-6">
              <ErrorState onRetry={fetchConversations} />
            </div>
          ) : conversations.length === 0 ? (
            <div className="p-6">
              <EmptyState
                icon={MessageSquare}
                title="Nenhuma conversa encontrada"
                description={
                  filter.status === "open"
                    ? "Nenhuma conversa aberta. Elas aparecerão aqui quando clientes interagirem com seus bots."
                    : "Nenhuma conversa corresponde aos filtros selecionados."
                }
              />
            </div>
          ) : (
            <div className="flex flex-col">
              {conversations.map((conv, i) => {
                const s = STATUS_CONFIG[conv.status];
                return (
                  <div
                    key={conv.id}
                    onClick={() => navigate(`/conversations/${conv.id}`)}
                    className="group flex items-center gap-4 px-4 py-3.5 cursor-pointer transition-colors"
                    style={{
                      borderBottom:
                        i < conversations.length - 1
                          ? "1px solid var(--color-surface-border)"
                          : "none",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background =
                        "rgba(124,58,237,0.04)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    {/* Avatar */}
                    <div
                      className="flex size-9 items-center justify-center rounded-full shrink-0"
                      style={{ background: "rgba(124,58,237,0.1)" }}
                    >
                      <span
                        className="text-xs font-bold"
                        style={{ color: "#A855F7" }}
                      >
                        {(conv.contact_name ||
                          conv.contact_phone)?.[0]?.toUpperCase()}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="flex flex-col flex-1 min-w-0">
                      <span
                        className="text-sm font-semibold truncate"
                        style={{
                          color: "var(--color-text-primary)",
                          fontFamily: "'Space Grotesk', sans-serif",
                        }}
                      >
                        {conv.contact_name || conv.contact_phone}
                      </span>
                      <span
                        className="text-xs truncate"
                        style={{ color: "var(--color-text-ghost)" }}
                      >
                        {conv.contact_phone}
                      </span>
                    </div>

                    {/* Direita */}
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                        style={{ background: s?.bg, color: s?.color }}
                      >
                        {s?.label}
                      </span>
                      {conv.status === "waiting" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleResume(conv.id);
                          }}
                          className="flex items-center h-7 px-2.5 rounded-md text-xs font-medium transition-colors"
                          style={{
                            border: "1px solid rgba(245,158,11,0.35)",
                            color: "#f59e0b",
                            background: "transparent",
                            cursor: "pointer",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background =
                              "rgba(245,158,11,0.1)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                          }}
                        >
                          <PlayCircle className="size-3 mr-1" /> Retomar bot
                        </button>
                      )}
                      {conv.status === "open" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleClose(conv.id);
                          }}
                          className="flex items-center h-7 px-2.5 rounded-md text-xs font-medium transition-colors"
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
                            e.currentTarget.style.borderColor =
                              "var(--color-surface-border)";
                            e.currentTarget.style.color =
                              "var(--color-text-muted)";
                          }}
                        >
                          <X className="size-3 mr-1" /> Encerrar
                        </button>
                      )}
                      <ChevronRight
                        className="size-4 transition-colors"
                        style={{ color: "var(--color-surface-border-deep)" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
