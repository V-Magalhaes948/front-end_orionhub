import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Smartphone,
  Bot,
  MessageSquare,
  Settings,
  FileText,
  HelpCircle,
  Zap,
  LogOut,
  Boxes,
  ShieldCheck,
  AlertTriangle,
  Undo2,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
// import logo from "../../assets/logo_branco_transparente.png";

const SIDEBAR_STORAGE_KEY = "orionhub_sidebar_expanded";

const BASE_NAV_LINKS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/instances", label: "Instâncias", icon: Smartphone },
  { to: "/conversations", label: "Conversas", icon: MessageSquare },
  { to: "/products", label: "Produtos", icon: Boxes },
];

const BOTS_LINK = { to: "/bots", label: "Bots", icon: Bot };

const MAIS_TAIL_LINKS = [
  { to: "/settings", label: "Configurações", icon: Settings },
  { to: "/docs", label: "Documentação", icon: FileText },
  { to: "/support", label: "Suporte", icon: HelpCircle },
  { to: "/refund-policy", label: "Reembolso", icon: Undo2 },
];

const ADMIN_LINK = { to: "/admin/users", label: "Admin", icon: ShieldCheck };

function isTrialExpired(user) {
  if (!user) return false;
  if (user.plan_status === "expired") return true;
  if (user.plan_expires_at) {
    return new Date(user.plan_expires_at).getTime() < Date.now();
  }
  return false;
}

function isRestrictedPlan(user) {
  if (!user) return false;
  if (user.plan_status === "trialing") return true;
  const planKey = (user?.plan?.slug || user?.plan?.name || "").toLowerCase();
  return planKey === "essential";
}

function getInitialExpanded() {
  try {
    return localStorage.getItem(SIDEBAR_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function NavItem({ to, label, icon: Icon, expanded, active }) {
  return (
    <Link
      to={to}
      title={!expanded ? label : undefined}
      className="relative flex items-center gap-3 px-3 py-2 rounded-[8px] text-sm transition-colors duration-150 outline-none w-full"
      style={{
        background: active ? "var(--color-brand)" : "transparent",
        color: active ? "#ffffff" : "var(--color-text-dim)",
        textDecoration: "none",
      }}
      onMouseEnter={(e) => {
        if (!active) {
          e.currentTarget.style.background = "rgba(110,59,255,0.04)";
          e.currentTarget.style.color = "var(--color-text-muted)";
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = "var(--color-text-dim)";
        }
      }}
    >
      <Icon className="shrink-0" size={15} />
      <span
        style={{
          fontWeight: 500,
          fontSize: 13,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          opacity: expanded ? 1 : 0,
          maxWidth: expanded ? 160 : 0,
          transition: "opacity 0.15s ease, max-width 0.2s ease",
        }}
      >
        {label}
      </span>
    </Link>
  );
}

export function Sidebar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [expanded, setExpanded] = useState(getInitialExpanded);

  function toggleExpanded() {
    setExpanded((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // localStorage indisponível (modo privado, etc.) — segue sem persistir
      }
      return next;
    });
  }

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const hasBotAccess = (user?.plan?.max_messages_per_month ?? 0) > 0;
  const restricted = isRestrictedPlan(user);

  const geralLinks = restricted
    ? BASE_NAV_LINKS.filter(
        (l) => l.to !== "/instances" && l.to !== "/conversations",
      )
    : BASE_NAV_LINKS;

  const maisLinks =
    hasBotAccess && !restricted
      ? [BOTS_LINK, ...MAIS_TAIL_LINKS]
      : MAIS_TAIL_LINKS;

  const sections = [
    { section: "Geral", links: geralLinks },
    { section: "Mais", links: maisLinks },
    ...(user?.is_admin
      ? [{ section: "Administração", links: [ADMIN_LINK] }]
      : []),
  ];

  const trialExpired = isTrialExpired(user);
  const planName = user?.plan?.name || "seu plano atual";
  const showUpgradeCard = trialExpired || !hasBotAccess;

  return (
    <aside
      className={cn(
        "relative flex flex-col py-5 shrink-0 transition-all duration-300 ease-in-out z-50 box-border",
        expanded ? "w-56 px-3" : "w-16 px-3",
      )}
      style={{
        background: "var(--color-surface-raised)",
        border: "1px solid var(--color-surface-border)",
        borderRadius: 16,
        margin: 16,
        marginRight: 0,
        height: "calc(100vh - 32px)",
        boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)",
        boxSizing: "border-box",
      }}
    >
      {/* Header: logo + toggle */}
      <div
        className={cn(
          "mb-6 flex items-center shrink-0",
          expanded ? "justify-between px-1" : "justify-center",
        )}
      >
        {expanded && (
          <div className="flex items-center gap-2 min-w-0">
            <span
              style={{
                fontSize: 17,
                fontWeight: 700,
                color: "var(--color-text-primary)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Orion<span style={{ color: "var(--color-brand)" }}>Hub</span>
              <span
                style={{ color: "var(--color-text-ghost)", fontWeight: 500 }}
              >
                .Space
              </span>
            </span>
          </div>
        )}

        <button
          onClick={toggleExpanded}
          aria-label={expanded ? "Recolher menu" : "Expandir menu"}
          aria-expanded={expanded}
          title={!expanded ? "Expandir menu" : undefined}
          style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            border: "1px solid var(--color-surface-border)",
            background: "var(--color-surface-base)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            flexShrink: 0,
            color: "var(--color-text-dim)",
            transition: "color 0.15s, border-color 0.15s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "var(--color-brand)";
            e.currentTarget.style.borderColor = "var(--color-brand)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--color-text-dim)";
            e.currentTarget.style.borderColor = "var(--color-surface-border)";
          }}
        >
          {expanded ? (
            <PanelLeftClose size={14} />
          ) : (
            <PanelLeftOpen size={14} />
          )}
        </button>
      </div>

      {/* Nav */}
      <div className="flex flex-col gap-5 overflow-hidden">
        {sections.map(({ section, links }, i) => (
          <div
            key={section}
            style={{
              borderTop:
                i > 0 ? "1px solid var(--color-surface-border)" : "none",
              paddingTop: i > 0 ? 20 : 0,
            }}
          >
            {expanded && (
              <p
                style={{
                  padding: "0 4px 6px",
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: "0.8px",
                  textTransform: "uppercase",
                  color: "var(--color-surface-border-deep)",
                }}
              >
                {section}
              </p>
            )}
            <nav className="flex flex-col gap-0.5">
              {links.map(({ to, label, icon }) => (
                <NavItem
                  key={to}
                  to={to}
                  label={label}
                  icon={icon}
                  expanded={expanded}
                  active={pathname === to}
                />
              ))}
            </nav>
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div className="flex flex-col gap-2 shrink-0 mt-auto">
        {/* Card de plano/upgrade — dinâmico, referencia o plano real */}
        {expanded && showUpgradeCard && (
          <div
            style={{
              borderRadius: 10,
              padding: 12,
              marginBottom: 4,
              border: trialExpired
                ? "1px solid rgba(248,113,113,0.25)"
                : "1px solid rgba(110,59,255,0.18)",
              background: trialExpired
                ? "rgba(248,113,113,0.06)"
                : "rgba(110,59,255,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 4,
              }}
            >
              {trialExpired ? (
                <AlertTriangle
                  size={12}
                  style={{ color: "var(--color-danger)" }}
                />
              ) : (
                <Zap size={12} style={{ color: "var(--color-accent-lilac)" }} />
              )}
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                }}
              >
                {trialExpired ? (
                  "Seu teste expirou"
                ) : (
                  <>
                    Plano{" "}
                    <span style={{ color: "var(--color-brand)" }}>
                      {planName}
                    </span>
                  </>
                )}
              </p>
            </div>
            <p
              style={{
                fontSize: 11,
                color: "var(--color-text-ghost)",
                lineHeight: 1.6,
                marginBottom: 10,
              }}
            >
              {trialExpired
                ? "Assine um plano para reconectar suas instâncias e voltar a usar o catálogo."
                : "Seu plano atual não inclui Bot de IA. Faça upgrade para automatizar atendimentos."}
            </p>
            <button
              onClick={() => navigate("/settings")}
              style={{
                width: "100%",
                borderRadius: 7,
                padding: "7px 0",
                fontSize: 12,
                fontWeight: 600,
                color: "#fff",
                border: "none",
                cursor: "pointer",
                background: trialExpired
                  ? "var(--color-danger)"
                  : "var(--color-brand)",
                transition: "opacity 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              {trialExpired ? "Assinar plano" : "Fazer upgrade"}
            </button>
          </div>
        )}

        {/* User / logout */}
        <button
          onClick={handleLogout}
          title={!expanded ? "Sair" : undefined}
          className={cn(
            "group flex items-center rounded-[8px] p-2 transition-colors",
            expanded ? "gap-2.5" : "justify-center",
          )}
          style={{
            border: "1px solid var(--color-surface-border)",
            background: "var(--color-surface-base)",
            cursor: "pointer",
            width: "100%",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgba(248,113,113,0.05)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "var(--color-surface-base)")
          }
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 7,
              background: "var(--color-brand-tint)",
              border: "1px solid rgba(110,59,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10,
              fontWeight: 700,
              color: "var(--color-accent-lilac)",
              flexShrink: 0,
            }}
          >
            {initials}
          </div>
          {expanded && (
            <>
              <div style={{ flex: 1, minWidth: 0, textAlign: "left" }}>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: "var(--color-text-secondary)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {user?.name}
                </p>
                <p
                  style={{
                    fontSize: 10,
                    color: "var(--color-text-ghost)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {user?.email}
                </p>
              </div>
              <LogOut
                size={13}
                style={{
                  flexShrink: 0,
                  color: "var(--color-surface-border-deep)",
                  transition: "color 0.15s",
                }}
                className="group-hover:text-red-400"
              />
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
