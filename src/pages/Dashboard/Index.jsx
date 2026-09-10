import { useEffect, useMemo, useState, useCallback, memo } from "react";
import {
  ArrowUpRight,
  ArrowDownRight /*, MoreHorizontal */,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { dashboardService } from "@/services/dashboard";
import { storefrontService } from "@/services/storeFront";
import { SetupBanner } from "@/components/dashboard/SetupBanner";
import { Modal } from "@/components/dashboard/Modal";
import StoreFrontForm from "@/components/dashboard/StoreFrontForm";
import { RecentConversationsPanel } from "@/pages/Dashboard/RecentConversationsPanel";
import { InstanceStatusPanel } from "@/pages/Dashboard/InstanceStatusPanel";
import { ProductsPanel } from "@/pages/Dashboard/ProductsPanel";
import { DashboardHeader } from "@/pages/Dashboard/DashBoardHeader";

const cardBase = {
  borderRadius: 16,
  padding: 20,
  display: "flex",
  flexDirection: "column",
  gap: 12,
  position: "relative",
  overflow: "hidden",
};

function TrendChip({ direction = "up", value, featured }) {
  if (value == null) return null;
  const up = direction === "up";
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 2,
        padding: "3px 7px",
        borderRadius: 99,
        fontSize: 10.5,
        fontWeight: 700,
        lineHeight: 1,
        color: featured
          ? "#fff"
          : up
            ? "var(--color-success)"
            : "var(--color-danger)",
        background: featured
          ? "rgba(255,255,255,0.18)"
          : up
            ? "var(--color-success-bg)"
            : "var(--color-danger-bg)",
      }}
    >
      <Icon size={11} strokeWidth={2.75} />
      {value}%
    </span>
  );
}

export const StatCard = memo(function StatCard({
  label,
  value,
  sub,
  iconPath,
  accent,
  accentBg,
  progress,
  pct,
  limit,
  trend, // opcional: { direction: "up" | "down", value: number }
  featured = false,
  loading = false,
}) {
  return (
    <div
      className={featured ? undefined : "panel-flat"}
      style={{
        ...cardBase,
        background: featured
          ? "var(--color-brand)"
          : "var(--color-surface-raised)",
        border: featured ? "none" : "1px solid var(--color-glass-border)",
        boxShadow: featured
          ? "0 8px 24px -8px var(--color-brand-tint)"
          : undefined,
      }}
    >
      {featured && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: -30,
            right: -30,
            width: 140,
            height: 140,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.1)",
          }}
        />
      )}

      {/* Linha 1: ícone + menu de opções */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: featured ? "rgba(255,255,255,0.18)" : accentBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke={featured ? "#fff" : accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={iconPath} />
          </svg>
        </div>

        {/* TODO: reativar quando definir as ações do menu (editar, arquivar, exportar, etc.)
  <button
    type="button"
    aria-label="Mais opções"
    style={{
      width: 26,
      height: 26,
      borderRadius: 7,
      border: "none",
      background: "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: featured ? "rgba(255,255,255,0.7)" : "var(--color-text-ghost)",
      cursor: "pointer",
      transition: "background 0.12s",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = featured
        ? "rgba(255,255,255,0.14)"
        : "var(--color-glass-border)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = "transparent";
    }}
  >
    <MoreHorizontal size={16} />
  </button>
  */}
      </div>

      {/* Linha 2: label + chip de tendência */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
          position: "relative",
          zIndex: 1,
        }}
      >
        <span
          style={{
            fontSize: 11.5,
            color: featured
              ? "rgba(255,255,255,0.75)"
              : "var(--color-text-dim)",
            fontWeight: 500,
            letterSpacing: "0.2px",
          }}
        >
          {label}
        </span>
        <TrendChip
          direction={trend?.direction}
          value={trend?.value}
          featured={featured}
        />
      </div>

      {loading ? (
        <div
          className="skeleton"
          style={{
            width: 84,
            height: featured ? 32 : 28,
            borderRadius: 6,
            position: "relative",
            zIndex: 1,
          }}
        />
      ) : (
        <p
          className="font-mono"
          style={{
            fontSize: featured ? 32 : 27,
            fontWeight: 700,
            color: featured ? "#fff" : "var(--color-text-primary)",
            letterSpacing: "-0.5px",
            lineHeight: 1,
            position: "relative",
            zIndex: 1,
          }}
        >
          {value}
        </p>
      )}

      {progress ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 5,
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              height: 5,
              background: featured
                ? "rgba(255,255,255,0.2)"
                : "var(--color-glass-border)",
              borderRadius: 99,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${Math.min(pct, 100)}%`,
                borderRadius: 99,
                transition: "width 0.4s ease",
                background: featured
                  ? "#fff"
                  : pct >= 80
                    ? "var(--color-danger)"
                    : "var(--color-brand)",
              }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span
              className="font-mono"
              style={{
                fontSize: 10,
                color: featured
                  ? "rgba(255,255,255,0.7)"
                  : "var(--color-text-ghost)",
              }}
            >
              {pct}% usado
            </span>
            <span
              className="font-mono"
              style={{
                fontSize: 10,
                color: featured
                  ? "rgba(255,255,255,0.7)"
                  : "var(--color-text-ghost)",
              }}
            >
              {limit?.toLocaleString("pt-BR")} limite
            </span>
          </div>
        </div>
      ) : (
        <p
          style={{
            fontSize: 11.5,
            color: featured
              ? "rgba(255,255,255,0.65)"
              : "var(--color-text-ghost)",
            position: "relative",
            zIndex: 1,
          }}
        >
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
  const [instancesLoading, setInstancesLoading] = useState(true);

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);

  const [conversations, setConversations] = useState([]);
  const [conversationsLoading, setConversationsLoading] = useState(true);

  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);

  const [storefront, setStorefront] = useState(undefined);
  const [showStoreModal, setShowStoreModal] = useState(false);

  const canUseInstances = (user?.plan?.max_instances ?? 0) > 0;

  useEffect(() => {
    dashboardService
      .stats()
      .then((res) => setStats(res.data))
      .finally(() => setStatsLoading(false));
    dashboardService
      .products()
      .then((res) => setProducts(res.data))
      .finally(() => setProductsLoading(false));

    if (canUseInstances) {
      dashboardService
        .instances()
        .then((res) => setInstances(res.data))
        .finally(() => setInstancesLoading(false));
      dashboardService
        .conversations()
        .then((res) => setConversations(res.data))
        .finally(() => setConversationsLoading(false));
    } else {
      setInstancesLoading(false);
      setConversationsLoading(false);
    }

    if (hasEssentialOrAbove) {
      storefrontService.me().then((res) => setStorefront(res.data));
    }
  }, [canUseInstances, hasEssentialOrAbove]);

  const connected = instances.filter((i) => i.status === "connected").length;
  const disconnected = instances.filter((i) => i.status === "disconnected");
  const limit = stats?.plan?.max_messages_per_month ?? 0;
  const used = user?.messages_this_month ?? 0;
  const pct = limit > 0 ? Math.round((used / limit) * 100) : 0;
  const hasInstances = canUseInstances;

  const goToInstances = useCallback(() => navigate("/instances"), [navigate]);
  const goToSettings = useCallback(() => navigate("/settings"), [navigate]);
  const goToConversations = useCallback(
    () => navigate("/conversations"),
    [navigate],
  );
  const goToProducts = useCallback(() => navigate("/products"), [navigate]);
  const openConversation = useCallback(
    (id) => navigate(`/conversations/${id}`),
    [navigate],
  );
  const openStoreModal = useCallback(() => setShowStoreModal(true), []);
  const closeStoreModal = useCallback(() => setShowStoreModal(false), []);

  // "Mensagens este mês" é a métrica que mais importa pro dono do negócio
  // (o pulso de uso da automação) — por isso vem primeiro e ganha destaque visual.
  const STAT_CARDS = useMemo(() => {
    const cards = [
      {
        key: "messages",
        featured: true,
        label: "Mensagens este mês",
        value: statsLoading ? "—" : used.toLocaleString("pt-BR"),
        iconPath:
          "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
        progress: true,
        pct,
        limit,
      },
      hasInstances && {
        key: "instances",
        label: "Instâncias ativas",
        value: instancesLoading ? "—" : connected,
        sub:
          disconnected.length > 0
            ? `${disconnected.length} desconectada${disconnected.length !== 1 ? "s" : ""}`
            : "Todas conectadas",
        subColor:
          disconnected.length > 0
            ? "var(--color-danger)"
            : "var(--color-success)",
        iconPath:
          "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
        accent: "var(--color-success)",
        accentBg: "var(--color-success-bg)",
      },
      hasInstances && {
        key: "conversations",
        label: "Conversas abertas",
        value: conversationsLoading ? "—" : conversations.length,
        sub: "Em andamento",
        iconPath:
          "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
        accent: "var(--color-brand)",
        accentBg: "var(--color-brand-tint)",
      },
      {
        key: "plan",
        label: "Plano atual",
        value: statsLoading ? "—" : (user?.plan?.name ?? "Free"),
        sub:
          limit > 0
            ? `${limit.toLocaleString("pt-BR")} msgs / mês`
            : "Sem limite",
        subColor: "var(--color-text-dim)",
        iconPath: "M13 10V3L4 14h7v7l9-11h-7z",
        accent: "var(--color-warning)",
        accentBg: "var(--color-warning-bg)",
      },
    ];

    return cards.filter(Boolean);
  }, [
    hasInstances,
    instancesLoading,
    conversationsLoading,
    statsLoading,
    connected,
    disconnected.length,
    conversations.length,
    used,
    pct,
    limit,
    user?.plan?.name,
  ]);

  const gridTemplateColumns = STAT_CARDS.map((c) =>
    c.featured ? "1.3fr" : "1fr",
  ).join(" ");

  return (
    <div
      className="flex flex-col h-full overflow-hidden"
      style={{ background: "var(--color-surface-base)", position: "relative" }}
    >
      <div
        className="flex flex-col gap-5 h-full overflow-y-auto"
        style={{ position: "relative", zIndex: 1 }}
      >
        <DashboardHeader
          userName={user?.name?.split(" ")[0]}
          hasInstances={hasInstances}
          onNewInstance={goToInstances}
          onUpgrade={goToSettings}
        />

        <div
          style={{
            padding: "0 28px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {storefront === null && hasEssentialOrAbove && (
            <SetupBanner onClick={openStoreModal} />
          )}

          <div className="dashboard-stats-grid" style={{ gridTemplateColumns }}>
            {STAT_CARDS.map(({ key, ...card }) => (
              <StatCard key={key} {...card} />
            ))}
          </div>

          {hasInstances && (
            <div className="dashboard-panels-grid">
              <RecentConversationsPanel
                conversations={conversations}
                loading={conversationsLoading}
                onOpenConversation={openConversation}
                onViewAll={goToConversations}
              />
              <InstanceStatusPanel
                instances={instances}
                loading={instancesLoading}
                onManage={goToInstances}
              />
            </div>
          )}

          <ProductsPanel
            products={products}
            loading={productsLoading}
            onViewAll={goToProducts}
            onOpenProduct={goToProducts}
          />
        </div>
      </div>

      {showStoreModal && (
        <Modal onClose={closeStoreModal}>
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
              closeStoreModal();
            }}
          />
        </Modal>
      )}
    </div>
  );
}
