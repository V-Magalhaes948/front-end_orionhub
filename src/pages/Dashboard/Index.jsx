import { useEffect, useMemo, useState, memo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { dashboardService } from "@/services/dashboard";
import { storefrontService } from "@/services/storeFront";
import { SetupBanner } from "@/components/dashboard/SetupBanner";
import { Modal } from "@/components/dashboard/Modal";
import StoreFrontForm from "@/components/dashboard/StoreFrontForm";

const STATUS = {
  connected: {
    label: "Conectada",
    color: "#22c55e",
    ring: "rgba(34,197,94,0.12)",
  },
  disconnected: {
    label: "Desconectada",
    color: "#f87171",
    ring: "rgba(248,113,113,0.12)",
  },
  pending: {
    label: "Pendente",
    color: "#fbbf24",
    ring: "rgba(251,191,36,0.12)",
  },
};

const StatCard = memo(function StatCard({
  label,
  value,
  sub,
  subColor,
  iconPath,
  accent,
  accentBg,
  progress,
  pct,
  limit,
}) {
  return (
    <div
      className="card-accent-top panel-flat"
      style={{
        borderRadius: 12,
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          borderRadius: "12px 12px 0 0",
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontSize: 11,
            color: "var(--color-text-dim)",
            fontWeight: 500,
            letterSpacing: "0.2px",
          }}
        >
          {label}
        </span>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 7,
            background: accentBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={iconPath} />
          </svg>
        </div>
      </div>

      <p
        style={{
          fontSize: 26,
          fontWeight: 700,
          color: "var(--color-text-primary)",
          letterSpacing: "-1px",
          lineHeight: 1,
        }}
      >
        {value}
      </p>

      {progress ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          <div
            style={{
              height: 3,
              background: "var(--color-glass-border)",
              borderRadius: 99,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${Math.min(pct, 100)}%`,
                borderRadius: 99,
                background:
                  pct >= 80
                    ? "linear-gradient(90deg, #f59e0b, #f87171)"
                    : "linear-gradient(90deg, #6366f1, #a78bfa)",
              }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 10, color: "var(--color-text-ghost)" }}>
              {pct}% usado
            </span>
            <span style={{ fontSize: 10, color: "var(--color-text-ghost)" }}>
              {limit?.toLocaleString("pt-BR")} limite
            </span>
          </div>
        </div>
      ) : (
        <p style={{ fontSize: 11, color: subColor ?? "var(--color-text-dim)" }}>
          {sub}
        </p>
      )}
    </div>
  );
});

export function Dashboard() {
  const { user, hasEssentialOrAbove } = useAuth();
  const navigate = useNavigate();
  const [instances, setInstances] = useState([]);
  const [products, setProducts] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [storefront, setStorefront] = useState(undefined);
  const [showStoreModal, setShowStoreModal] = useState(false);

  const canUseInstances = (user?.plan?.max_instances ?? 0) > 0;

  useEffect(() => {
    async function load() {
      try {
        const requests = [
          dashboardService.stats(),
          dashboardService.products(),
        ];

        if (canUseInstances) {
          requests.push(
            dashboardService.instances(),
            dashboardService.conversations(),
          );
        }

        if (hasEssentialOrAbove) {
          requests.push(storefrontService.me());
        }

        const results = await Promise.all(requests);
        let i = 0;
        setStats(results[i++].data);
        setProducts(results[i++].data);
        if (canUseInstances) {
          setInstances(results[i++].data);
          setConversations(results[i++].data);
        }
        if (hasEssentialOrAbove) {
          setStorefront(results[i++].data);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [canUseInstances, hasEssentialOrAbove]);

  const connected = instances.filter((i) => i.status === "connected").length;
  const disconnected = instances.filter((i) => i.status === "disconnected");
  const limit = stats?.plan?.max_messages_per_month ?? 0;
  const used = user?.messages_this_month ?? 0;
  const pct = limit > 0 ? Math.round((used / limit) * 100) : 0;
  const hasInstances = canUseInstances;

  const STAT_CARDS = useMemo(() => {
    const cards = [
      hasInstances && {
        label: "Instâncias ativas",
        value: loading ? "—" : connected,
        sub:
          disconnected.length > 0
            ? `${disconnected.length} desconectada${disconnected.length !== 1 ? "s" : ""}`
            : "Todas conectadas",
        subColor: disconnected.length > 0 ? "#f87171" : "#22c55e",
        iconPath:
          "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
        accent: "#22c55e",
        accentBg: "rgba(34,197,94,0.08)",
      },
      hasInstances && {
        label: "Conversas abertas",
        value: loading ? "—" : conversations.length,
        sub: "Em andamento",
        iconPath:
          "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
        accent: "#a78bfa",
        accentBg: "rgba(167,139,250,0.1)",
      },
      hasInstances && {
        label: "Mensagens este mês",
        value: loading ? "—" : used.toLocaleString("pt-BR"),
        iconPath:
          "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
        accent: "#6366f1",
        accentBg: "rgba(99,102,241,0.08)",
        progress: true,
        pct,
        limit,
      },
      {
        label: "Plano atual",
        value: loading ? "—" : (user?.plan?.name ?? "Free"),
        sub:
          limit > 0
            ? `${limit.toLocaleString("pt-BR")} msgs / mês`
            : "Sem limite",
        subColor: "var(--color-text-dim)",
        iconPath: "M13 10V3L4 14h7v7l9-11h-7z",
        accent: "#fbbf24",
        accentBg: "rgba(251,191,36,0.08)",
      },
    ];

    return cards.filter(Boolean);
  }, [
    hasInstances,
    loading,
    connected,
    disconnected.length,
    conversations.length,
    used,
    pct,
    limit,
    user?.plan?.name,
  ]);

  const panelStyle = {
    borderRadius: 12,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    position: "relative",
  };

  const panelHeaderStyle = {
    padding: "16px 18px",
    borderBottom: "1px solid var(--color-glass-border)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    zIndex: 1,
  };

  const linkBtnStyle = {
    display: "flex",
    alignItems: "center",
    gap: 4,
    fontSize: 11,
    color: "#7C3AED",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontWeight: 500,
  };

  return (
    <div
      className="flex flex-col h-full overflow-hidden"
      style={{ background: "var(--color-surface-base)", position: "relative" }}
    >
      <div
        className="flex flex-col gap-5 h-full overflow-y-auto"
        style={{ position: "relative", zIndex: 1 }}
      >
        {/* Header — barra de vidro fixa no topo, como a janela flutuante da referência */}
        <div
          style={{
            padding: "24px 28px 20px",
            borderBottom: "1px solid var(--color-glass-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "var(--color-surface-raised)",
            flexShrink: 0,
          }}
        >
          <div style={{ position: "relative", zIndex: 1 }}>
            <h1
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: "var(--color-text-primary)",
                letterSpacing: "-0.4px",
              }}
            >
              Olá, {user?.name?.split(" ")[0]} 👋
            </h1>
            <p
              style={{
                fontSize: 12,
                color: "var(--color-text-ghost)",
                marginTop: 3,
                textTransform: "capitalize",
              }}
            >
              {new Date().toLocaleDateString("pt-BR", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </p>
          </div>

          <div style={{ position: "relative", zIndex: 1 }}>
            {hasInstances ? (
              <button
                className="btn btn-primary"
                onClick={() => navigate("/instances")}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Nova instância
              </button>
            ) : (
              <button
                className="btn btn-secondary"
                onClick={() => navigate("/settings")}
              >
                Fazer upgrade
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            padding: "0 28px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {storefront === null && hasEssentialOrAbove && (
            <SetupBanner onClick={() => setShowStoreModal(true)} />
          )}
          {/* Stat cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${STAT_CARDS.length}, 1fr)`,
              gap: 12,
            }}
          >
            {STAT_CARDS.map((card) => (
              <StatCard key={card.label} {...card} />
            ))}
          </div>

          {/* Panels */}
          {hasInstances && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
              }}
            >
              {/* Conversas */}
              <div className="glass-panel" style={panelStyle}>
                <div style={panelHeaderStyle}>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--color-text-secondary)",
                    }}
                  >
                    Conversas recentes
                  </span>
                  {conversations.length > 5 && (
                    <button
                      onClick={() => navigate("/conversations")}
                      style={linkBtnStyle}
                    >
                      Ver todas
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </button>
                  )}
                </div>
                {conversations.length === 0 ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      padding: 40,
                      color: "var(--color-surface-border-deep)",
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <p
                      style={{ fontSize: 12, color: "var(--color-text-ghost)" }}
                    >
                      Nenhuma conversa aberta.
                    </p>
                  </div>
                ) : (
                  conversations.slice(0, 5).map((conv, i) => {
                    const label = conv.contact_name || conv.contact_phone;
                    return (
                      <div
                        key={conv.id}
                        className="glass-row"
                        onClick={() => navigate(`/conversations/${conv.id}`)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          padding: "12px 18px",
                          borderBottom:
                            i < 4
                              ? "1px solid var(--color-glass-border)"
                              : "none",
                          cursor: "pointer",
                          transition: "background 0.12s",
                          position: "relative",
                          zIndex: 1,
                          background: "transparent",
                        }}
                      >
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: 8,
                            background: "rgba(124,58,237,0.1)",
                            border: "1px solid rgba(124,58,237,0.2)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 12,
                            fontWeight: 700,
                            color: "#a78bfa",
                            flexShrink: 0,
                          }}
                        >
                          {label?.[0]?.toUpperCase()}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p
                            style={{
                              fontSize: 12.5,
                              fontWeight: 500,
                              color: "var(--color-text-secondary)",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {label}
                          </p>
                          <p
                            style={{
                              fontSize: 11,
                              color: "var(--color-text-ghost)",
                              marginTop: 1,
                            }}
                          >
                            {conv.contact_phone}
                          </p>
                        </div>
                        <span className="badge badge-success">aberta</span>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Instâncias */}
              <div className="glass-panel" style={panelStyle}>
                <div style={panelHeaderStyle}>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--color-text-secondary)",
                    }}
                  >
                    Status das instâncias
                  </span>
                  <button
                    onClick={() => navigate("/instances")}
                    style={linkBtnStyle}
                  >
                    Gerenciar
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                {instances.length === 0 ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      padding: 40,
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      style={{ color: "var(--color-surface-border-deep)" }}
                      aria-hidden="true"
                    >
                      <path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <p
                      style={{ fontSize: 12, color: "var(--color-text-ghost)" }}
                    >
                      Nenhuma instância criada.
                    </p>
                  </div>
                ) : (
                  instances.map((inst, i) => {
                    const s = STATUS[inst.status] ?? STATUS.pending;
                    return (
                      <div
                        key={inst.id}
                        className="glass-row"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          padding: "12px 18px",
                          borderBottom:
                            i < instances.length - 1
                              ? "1px solid var(--color-glass-border)"
                              : "none",
                          position: "relative",
                          zIndex: 1,
                          background: "transparent",
                        }}
                      >
                        <span
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            background: s.color,
                            boxShadow: `0 0 0 3px ${s.ring}`,
                            flexShrink: 0,
                            animation:
                              inst.status === "connected"
                                ? "pulse-green 2.5s ease-in-out infinite"
                                : "none",
                          }}
                        />
                        <span
                          style={{
                            flex: 1,
                            fontSize: 12.5,
                            color: "var(--color-text-muted)",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {inst.name}
                        </span>
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 500,
                            color: s.color,
                            flexShrink: 0,
                          }}
                        >
                          {s.label}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          <div className="glass-panel" style={panelStyle}>
            <div style={panelHeaderStyle}>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--color-text-secondary)",
                }}
              >
                Produtos recentes
              </span>
              <button
                onClick={() => navigate("/products")}
                style={linkBtnStyle}
              >
                Ver todos
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {products.length === 0 ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  padding: 40,
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  style={{ color: "var(--color-surface-border-deep)" }}
                  aria-hidden="true"
                >
                  <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <p style={{ fontSize: 12, color: "var(--color-text-ghost)" }}>
                  Nenhum produto cadastrado.
                </p>
              </div>
            ) : (
              products.map((prod, i) => (
                <div
                  key={prod.id}
                  className="glass-row"
                  onClick={() => navigate(`/products/${prod.id}`)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "12px 18px",
                    borderBottom:
                      i < products.length - 1
                        ? "1px solid var(--color-glass-border)"
                        : "none",
                    cursor: "pointer",
                    transition: "background 0.12s",
                    position: "relative",
                    zIndex: 1,
                    background: "transparent",
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      overflow: "hidden",
                      background: "rgba(124,58,237,0.1)",
                      border: "1px solid rgba(124,58,237,0.2)",
                      flexShrink: 0,
                    }}
                  >
                    {prod.image_vitrine_url ? (
                      <img
                        src={prod.image_vitrine_url}
                        alt={prod.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 12,
                          fontWeight: 700,
                          color: "#a78bfa",
                        }}
                      >
                        {prod.name?.[0]?.toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontSize: 12.5,
                        fontWeight: 500,
                        color: "var(--color-text-secondary)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {prod.name}
                    </p>
                  </div>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 600,
                      color: "var(--color-text-primary)",
                      flexShrink: 0,
                    }}
                  >
                    {prod.pricing_mode === "measured"
                      ? `${Number(prod.price_per_unit).toLocaleString("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        })}/${prod.unit_label}`
                      : Number(prod.price).toLocaleString("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        })}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      {showStoreModal && (
        <Modal onClose={() => setShowStoreModal(false)}>
          <h2
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: "var(--color-text-primary)",
              marginBottom: 4,
            }}
          >
            Criar path da loja
          </h2>
          <p
            style={{
              fontSize: 12,
              color: "var(--color-text-dim)",
              marginBottom: 16,
            }}
          >
            Defina o endereço que seus clientes vão usar para acessar sua loja.
          </p>
          <StoreFrontForm
            onSuccess={(data) => {
              setStorefront(data);
              setShowStoreModal(false);
            }}
          />
        </Modal>
      )}
    </div>
  );
}
