import { useAuth } from "@/contexts/AuthContext";
import { useSearch } from "@/hooks/useSearch";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useNotifications } from "@/hooks/useNotifications";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  LogOut,
  Settings,
  Bell,
  Search,
  MessageSquare,
  Smartphone,
  Bot,
  ChevronDown,
  ChevronRight,
  Moon,
  Sun,
  Boxes,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

const ROUTE_LABELS = {
  "/dashboard": "Dashboard",
  "/instances": "Instâncias",
  "/conversations": "Conversas",
  "/products": "Produtos",
  "/bots": "Bots",
  "/settings": "Configurações",
  "/docs": "Documentação",
  "/support": "Suporte",
  "/refund-policy": "Reembolso",
};

function IconBtn({ onClick, children, title }) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        width: 32,
        height: 32,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 8,
        border: "1px solid var(--color-glass-border)",
        background: "transparent",
        color: "var(--color-text-dim)",
        cursor: "pointer",
        transition: "background 0.15s, color 0.15s, border-color 0.15s",
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(124,58,237,0.08)";
        e.currentTarget.style.color = "#a78bfa";
        e.currentTarget.style.borderColor = "rgba(124,58,237,0.25)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "var(--color-text-dim)";
        e.currentTarget.style.borderColor = "var(--color-glass-border)";
      }}
    >
      {children}
    </button>
  );
}

export function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { notifications, unread, markAsRead } = useNotifications();
  const { query, search, results, loading, loadData } = useSearch();
  const [searchOpen, setSearchOpen] = useState(false);
  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") === "dark",
  );
  const searchRef = useRef(null);

  const pageLabel = ROUTE_LABELS[pathname] ?? "—";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    function handleClick(e) {
      if (searchRef.current && !searchRef.current.contains(e.target))
        setSearchOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.querySelector("input")?.focus();
        setSearchOpen(true);
        loadData();
      }
      if (e.key === "Escape") setSearchOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [loadData]);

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

  const hasResults =
    results.instances.length > 0 ||
    results.conversations.length > 0 ||
    results.bots.length > 0;

  return (
    <header
      className="glass-panel-strong"
      style={{
        height: 52,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: "0 20px",
        borderTop: "none",
        borderLeft: "none",
        borderRight: "none",
        borderBottom: "1px solid var(--color-glass-border)",
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        position: "sticky",
        top: 0,
        zIndex: 30,
        flexShrink: 0,
      }}
    >
      {/* Breadcrumb */}
      <div
        style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}
      >
        <Link
          to="/dashboard"
          className="breadcrumb-item"
          style={{ fontSize: 12, textDecoration: "none" }}
        >
          OrionHub
        </Link>
        <ChevronRight size={11} className="breadcrumb-separator" />
        <span className="breadcrumb-item current" style={{ fontSize: 12 }}>
          {pageLabel}
        </span>
      </div>

      {/* Search */}
      <div
        style={{ flex: 1, maxWidth: 320, position: "relative" }}
        ref={searchRef}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Search
            size={13}
            style={{
              position: "absolute",
              left: 12,
              color: "var(--color-text-ghost)",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />
          <input
            type="text"
            placeholder="Busque por instâncias, bots e conversas..."
            value={query}
            className="field-input"
            onFocus={() => {
              setSearchOpen(true);
              loadData();
            }}
            onChange={(e) => {
              search(e.target.value);
              setSearchOpen(true);
            }}
            style={{
              height: 32,
              width: "100%",
              paddingLeft: 34,
              paddingRight: 44,
              fontSize: 12,
            }}
          />
          <div style={{ position: "absolute", right: 12 }}>
            {loading ? (
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  border: "1.5px solid #7c3aed",
                  borderTopColor: "transparent",
                  animation: "spin 0.7s linear infinite",
                }}
              />
            ) : !query ? (
              <span className="badge badge-neutral" style={{ fontSize: 10 }}>
                ⌘K
              </span>
            ) : null}
          </div>
        </div>

        {/* Dropdown search */}
        {searchOpen && query.trim() && (
          <div
            className="glass-panel-strong anim-scale-in"
            style={{
              position: "absolute",
              top: 38,
              left: 0,
              right: 0,
              borderRadius: 10,
              overflow: "hidden",
              zIndex: 50,
            }}
          >
            {!hasResults ? (
              <p
                style={{
                  padding: "20px 0",
                  textAlign: "center",
                  fontSize: 12,
                  color: "var(--color-text-ghost)",
                }}
              >
                Nenhum resultado para "{query}"
              </p>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  maxHeight: 260,
                  overflowY: "auto",
                }}
              >
                {[
                  {
                    key: "instances",
                    label: "Instâncias",
                    icon: Smartphone,
                    items: results.instances,
                    getLabel: (i) => i.name,
                    onClick: () => navigate("/instances"),
                  },
                  {
                    key: "bots",
                    label: "Bots",
                    icon: Bot,
                    items: results.bots,
                    getLabel: (b) => b.name,
                    onClick: () => navigate("/bots"),
                  },
                  {
                    key: "conversations",
                    label: "Conversas",
                    icon: MessageSquare,
                    items: results.conversations,
                    getLabel: (c) => c.contact_name || c.contact_phone,
                    onClick: (c) => navigate(`/conversations/${c.id}`),
                  },
                ].map(
                  ({ key, label, icon: Icon, items, getLabel, onClick }) =>
                    items.length > 0 && (
                      <div key={key}>
                        <p
                          style={{
                            padding: "6px 12px",
                            fontSize: 9,
                            fontWeight: 700,
                            letterSpacing: "0.8px",
                            textTransform: "uppercase",
                            color: "var(--color-text-ghost)",
                            background: "var(--color-glass-bg-soft)",
                          }}
                        >
                          {label}
                        </p>
                        {items.map((item) => (
                          <button
                            key={item.id}
                            className="glass-row"
                            onClick={() => {
                              onClick(item);
                              setSearchOpen(false);
                              search("");
                            }}
                            style={{
                              width: "100%",
                              display: "flex",
                              alignItems: "center",
                              gap: 10,
                              padding: "8px 12px",
                              textAlign: "left",
                              fontSize: 12,
                              color: "var(--color-text-muted)",
                              background: "transparent",
                              border: "none",
                              cursor: "pointer",
                              transition: "background 0.12s",
                            }}
                          >
                            <Icon
                              size={13}
                              style={{
                                color: "var(--color-text-dim)",
                                flexShrink: 0,
                              }}
                            />
                            {getLabel(item)}
                          </button>
                        ))}
                      </div>
                    ),
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div
        style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}
      >
        <IconBtn onClick={() => navigate("/products")} title="Produtos">
          <Boxes size={15} />
        </IconBtn>

        <IconBtn onClick={() => setDark((d) => !d)} title="Alternar tema">
          {dark ? <Sun size={15} /> : <Moon size={15} />}
        </IconBtn>

        {/* Notificações */}
        <Popover onOpenChange={(open) => open && markAsRead()}>
          <PopoverTrigger asChild>
            <button
              style={{
                width: 32,
                height: 32,
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 8,
                border: "1px solid var(--color-glass-border)",
                background: "transparent",
                color: "var(--color-text-dim)",
                cursor: "pointer",
                transition: "background 0.15s, color 0.15s, border-color 0.15s",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(124,58,237,0.08)";
                e.currentTarget.style.color = "#a78bfa";
                e.currentTarget.style.borderColor = "rgba(124,58,237,0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--color-text-dim)";
                e.currentTarget.style.borderColor = "var(--color-glass-border)";
              }}
            >
              <Bell size={15} />
              {unread > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: 7,
                    right: 7,
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#7C3AED",
                    boxShadow: "0 0 0 2px var(--color-glass-bg-strong)",
                  }}
                />
              )}
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            sideOffset={8}
            className="glass-panel-strong anim-scale-in"
            style={{
              width: 288,
              padding: 0,
              overflow: "hidden",
              borderRadius: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                borderBottom: "1px solid var(--color-glass-border)",
              }}
            >
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--color-text-secondary)",
                }}
              >
                Notificações
              </p>
              {notifications.length > 0 && (
                <span
                  style={{ fontSize: 11, color: "var(--color-text-ghost)" }}
                >
                  {notifications.length} recentes
                </span>
              )}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                maxHeight: 260,
                overflowY: "auto",
              }}
            >
              {notifications.length === 0 ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "32px 0",
                    gap: 8,
                  }}
                >
                  <Bell
                    size={22}
                    style={{ color: "var(--color-surface-border-deep)" }}
                  />
                  <p style={{ fontSize: 12, color: "var(--color-text-ghost)" }}>
                    Nenhuma notificação
                  </p>
                </div>
              ) : (
                notifications.map((n, i) => (
                  <div
                    key={i}
                    className="glass-row"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                      padding: "10px 16px",
                      borderBottom: "1px solid var(--color-glass-border)",
                    }}
                  >
                    <p
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "var(--color-text-secondary)",
                      }}
                    >
                      {n.title}
                    </p>
                    <p style={{ fontSize: 12, color: "var(--color-text-dim)" }}>
                      {n.message}
                    </p>
                    <p
                      style={{
                        fontSize: 11,
                        color: "var(--color-text-ghost)",
                        marginTop: 2,
                      }}
                    >
                      {new Date(n.at).toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                ))
              )}
            </div>
          </PopoverContent>
        </Popover>

        {/* Divider */}
        <div
          style={{
            width: 1,
            height: 20,
            background: "var(--color-glass-border)",
            margin: "0 2px",
          }}
        />

        {/* Perfil */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "5px 8px",
                borderRadius: 8,
                border: "1px solid transparent",
                background: "transparent",
                cursor: "pointer",
                outline: "none",
                transition: "background 0.15s, border-color 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(124,58,237,0.06)";
                e.currentTarget.style.borderColor = "var(--color-glass-border)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "transparent";
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 7,
                  background: "rgba(124,58,237,0.15)",
                  border: "1px solid rgba(124,58,237,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 10,
                  fontWeight: 700,
                  color: "#a78bfa",
                  flexShrink: 0,
                }}
              >
                {initials}
              </div>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: "var(--color-text-muted)",
                }}
                className="hidden md:block"
              >
                {user?.name?.split(" ")[0]}
              </span>
              <ChevronDown
                size={11}
                style={{ color: "var(--color-text-ghost)" }}
                className="hidden md:block"
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="dropdown-menu anim-scale-in"
            style={{ width: 176 }}
          >
            <DropdownMenuItem
              onClick={() => navigate("/settings")}
              className="dropdown-item"
            >
              <Settings size={13} style={{ marginRight: 8 }} /> Configurações
            </DropdownMenuItem>
            <DropdownMenuSeparator className="dropdown-divider" />
            <DropdownMenuItem
              onClick={handleLogout}
              className="dropdown-item"
              style={{ color: "#f87171" }}
            >
              <LogOut size={13} style={{ marginRight: 8 }} /> Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </header>
  );
}
