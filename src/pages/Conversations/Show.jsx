import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { conversationsService } from "@/services/conversations";
import { messagesService } from "@/services/messages";
import { ArrowLeft, Send, X, PlayCircle, AlertTriangle } from "lucide-react";
import { getSocket } from "@/lib/socket";
import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";

export function ConversationShow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [resuming, setResuming] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    async function fetchAll() {
      try {
        const [convRes, msgsRes] = await Promise.all([
          conversationsService.show(id),
          messagesService.list(id),
        ]);
        setConversation(convRes.data);
        setMessages(msgsRes.data);
      } catch {
        toast.error("Erro ao carregar conversa");
      }
    }
    fetchAll();
  }, [id]);

  useEffect(() => {
    const socket = getSocket();

    function joinRoom() {
      socket.emit("join:conversation", id);
    }

    function handleNewMessage(msg) {
      setMessages((prev) =>
        prev.find((m) => m.id === msg.id) ? prev : [...prev, msg],
      );
    }

    function handleConversationClosed(payload) {
      if (String(payload?.id) !== String(id)) return;
      setConversation((prev) =>
        prev ? { ...prev, status: payload.status ?? "closed" } : prev,
      );
      toast.info("Conversa encerrada automaticamente pelo fluxo");
    }

    function handleConversationWaiting(payload) {
      if (String(payload?.id) !== String(id)) return;
      setConversation((prev) =>
        prev ? { ...prev, status: payload.status ?? "waiting" } : prev,
      );
      toast.info("O bot pausou o atendimento e está aguardando você");
    }

    function handleConversationResumed(payload) {
      if (String(payload?.id) !== String(id)) return;
      setConversation((prev) =>
        prev ? { ...prev, status: payload.status ?? "open" } : prev,
      );
    }

    joinRoom(); // entra imediatamente se já conectado
    socket.on("connect", joinRoom); // reentra a cada reconexão
    socket.on("message:new", handleNewMessage);
    socket.on("conversation:closed", handleConversationClosed);
    socket.on("conversation:waiting", handleConversationWaiting);
    socket.on("conversation:resumed", handleConversationResumed);

    return () => {
      socket.off("connect", joinRoom);
      socket.off("message:new", handleNewMessage);
      socket.off("conversation:closed", handleConversationClosed);
      socket.off("conversation:waiting", handleConversationWaiting);
      socket.off("conversation:resumed", handleConversationResumed);
    };
  }, [id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend() {
    if (!text.trim()) return;
    setSending(true);
    try {
      const res = await messagesService.send(id, {
        content: text,
        role: "assistant",
      });
      setText("");
      setMessages((prev) =>
        prev.find((m) => m.id === res.data.id) ? prev : [...prev, res.data],
      );
    } catch {
      toast.error("Erro ao enviar mensagem");
    } finally {
      setSending(false);
    }
  }

  async function handleClose() {
    try {
      await conversationsService.close(id);
      toast.success("Conversa encerrada");
      setConversation((prev) => ({ ...prev, status: "closed" }));
    } catch {
      toast.error("Erro ao encerrar");
    }
  }

  async function handleResume() {
    setResuming(true);
    try {
      await conversationsService.resume(id);
      toast.success("Bot reativado nesta conversa");
      setConversation((prev) => ({ ...prev, status: "open" }));
    } catch {
      toast.error("Erro ao reativar o bot");
    } finally {
      setResuming(false);
    }
  }

  const contactLabel =
    conversation?.contact_name || conversation?.contact_phone;
  const initials = contactLabel?.[0]?.toUpperCase();
  const isWaiting = conversation?.status === "waiting";
  const canReply = conversation?.status === "open" || isWaiting;

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: "var(--color-surface-base)" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 flex-shrink-0"
        style={{
          borderBottom: "1px solid var(--color-surface-border)",
          background: "var(--color-surface-raised)",
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/conversations")}
            className="flex items-center justify-center size-8 rounded-lg transition-colors"
            style={{
              border: "1px solid var(--color-surface-border)",
              background: "transparent",
              color: "var(--color-text-dim)",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--color-text-primary)";
              e.currentTarget.style.borderColor =
                "var(--color-surface-border-deep)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--color-text-dim)";
              e.currentTarget.style.borderColor = "var(--color-surface-border)";
            }}
          >
            <ArrowLeft className="size-4" />
          </button>
          <div
            className="flex size-8 items-center justify-center rounded-full shrink-0"
            style={{ background: "rgba(124,58,237,0.12)" }}
          >
            <span className="text-xs font-bold" style={{ color: "#A855F7" }}>
              {initials}
            </span>
          </div>
          <div>
            <p
              className="text-sm font-semibold leading-tight"
              style={{
                color: "var(--color-text-primary)",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {contactLabel}
            </p>
            <p className="text-xs" style={{ color: "var(--color-text-ghost)" }}>
              {conversation?.contact_phone}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isWaiting && (
            <button
              onClick={handleResume}
              disabled={resuming}
              className="flex items-center h-8 px-3 rounded-lg text-xs font-medium transition-colors"
              style={{
                border: "1px solid rgba(245,158,11,0.35)",
                color: "#f59e0b",
                background: "transparent",
                cursor: "pointer",
                opacity: resuming ? 0.6 : 1,
              }}
            >
              <PlayCircle className="size-3.5 mr-1.5" />
              {resuming ? "Reativando..." : "Retomar bot"}
            </button>
          )}
          {conversation?.status !== "closed" && (
            <button
              onClick={handleClose}
              className="flex items-center h-8 px-3 rounded-lg text-xs font-medium transition-colors"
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
                e.currentTarget.style.color = "var(--color-text-muted)";
              }}
            >
              <X className="size-3.5 mr-1.5" /> Encerrar
            </button>
          )}
        </div>
      </div>

      {isWaiting && (
        <div
          className="flex items-center gap-2 px-4 py-2.5 flex-shrink-0"
          style={{
            background: "rgba(245,158,11,0.08)",
            borderBottom: "1px solid rgba(245,158,11,0.2)",
          }}
        >
          <AlertTriangle
            className="size-3.5 shrink-0"
            style={{ color: "#f59e0b" }}
          />
          <span style={{ fontSize: 12.5, color: "#f59e0b" }}>
            O bot pausou o atendimento e está aguardando sua resposta. Envie uma
            mensagem ou clique em "Retomar bot" para o bot continuar sozinho.
          </span>
        </div>
      )}

      {/* Mensagens */}
      <div
        className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-2"
        style={{ background: "var(--color-surface-base)" }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex",
              msg.role === "assistant" ? "justify-end" : "justify-start",
            )}
          >
            <div
              className={cn(
                "max-w-[65%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed prose prose-sm",
                msg.role === "assistant"
                  ? "rounded-br-sm prose-invert"
                  : "rounded-bl-sm",
              )}
              style={
                msg.role === "assistant"
                  ? {
                      background: "linear-gradient(135deg, #6366F1, #7C3AED)",
                      color: "#fff",
                    }
                  : {
                      background: "var(--color-surface-raised)",
                      border: "1px solid var(--color-surface-border)",
                      color: "var(--color-text-secondary)",
                    }
              }
            >
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      {canReply && (
        <div
          className="flex items-center gap-2 px-4 py-3 flex-shrink-0"
          style={{
            borderTop: "1px solid var(--color-surface-border)",
            background: "var(--color-surface-raised)",
          }}
        >
          <input
            placeholder="Digite uma mensagem..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            style={{
              flex: 1,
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
          <button
            onClick={handleSend}
            disabled={sending || !text.trim()}
            className="flex items-center justify-center size-9 rounded-lg transition-opacity shrink-0"
            style={{
              background: "linear-gradient(135deg, #6366F1, #7C3AED)",
              border: "none",
              cursor: "pointer",
              color: "#fff",
              opacity: sending || !text.trim() ? 0.5 : 1,
            }}
          >
            <Send className="size-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
