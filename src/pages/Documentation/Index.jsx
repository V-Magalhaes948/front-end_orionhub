import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { DOC_GROUPS, VALUE_MANIFESTO } from "@/data/documentationContent";

function NavItem({ section, active, onClick }) {
  const Icon = section.icon;
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-2.5 text-left transition-colors"
      style={{
        padding: "7px 12px",
        borderRadius: 8,
        border: "none",
        cursor: "pointer",
        background: active ? "rgba(124,58,237,0.08)" : "transparent",
      }}
      onMouseEnter={(e) => {
        if (!active) e.currentTarget.style.background = "rgba(124,58,237,0.04)";
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.background = "transparent";
      }}
    >
      <span
        className="relative flex items-center justify-center size-6 rounded-full shrink-0"
        style={{
          background: active
            ? "rgba(124,58,237,0.12)"
            : "var(--color-surface-raised)",
          border: `1px solid ${active ? "rgba(124,58,237,0.3)" : "var(--color-surface-border)"}`,
        }}
      >
        <Icon
          className="size-3"
          style={{ color: active ? "#A855F7" : "var(--color-text-ghost)" }}
        />
        {active && (
          <span
            className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full"
            style={{
              background: "#22c55e",
              boxShadow: "0 0 0 2px var(--color-surface-base)",
            }}
          />
        )}
      </span>
      <span
        className="text-xs truncate"
        style={{
          color: active ? "var(--color-text-primary)" : "var(--color-text-dim)",
          fontWeight: active ? 600 : 400,
        }}
      >
        {section.title}
      </span>
    </button>
  );
}

/**
 * Bloco de conteúdo de uma seção individual. Mesmo padrão de "card" usado
 * em Products/Conversations: superfície elevada, borda sutil, cantos 12px.
 */
function DocSection({ section, registerRef }) {
  const Icon = section.icon;
  return (
    <article
      id={section.id}
      ref={(el) => registerRef(section.id, el)}
      className="scroll-mt-6"
      style={{
        borderRadius: 12,
        border: "1px solid var(--color-surface-border)",
        background: "var(--color-surface-raised)",
        padding: "22px 26px",
      }}
    >
      <div className="flex items-center gap-3 mb-3">
        <span
          className="flex items-center justify-center size-9 rounded-full shrink-0"
          style={{ background: "rgba(124,58,237,0.1)" }}
        >
          <Icon className="size-4" style={{ color: "#A855F7" }} />
        </span>
        <div>
          <h3
            className="text-base font-bold"
            style={{
              color: "var(--color-text-primary)",
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "-0.2px",
            }}
          >
            {section.title}
          </h3>
          <p className="text-xs" style={{ color: "var(--color-text-ghost)" }}>
            {section.summary}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {section.body.map((paragraph, i) => (
          <p
            key={i}
            className="text-sm leading-relaxed"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}

/**
 * Cabeçalho de um grupo temático no conteúdo principal. Cada grupo diz por
 * que essas seções estão juntas, não só o que elas são.
 */
function GroupHeader({ group, index }) {
  return (
    <div className="flex items-baseline gap-3 mt-2">
      <span
        className="text-xs font-bold tabular-nums"
        style={{ color: "var(--color-surface-border-deep)" }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h2
          className="text-sm font-bold uppercase"
          style={{
            color: "#A855F7",
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "0.06em",
          }}
        >
          {group.title}
        </h2>
        <p
          className="text-xs mt-0.5"
          style={{ color: "var(--color-text-ghost)" }}
        >
          {group.description}
        </p>
      </div>
    </div>
  );
}

export function Documentation() {
  const allSections = DOC_GROUPS.flatMap((g) => g.sections);
  const [activeId, setActiveId] = useState(allSections[0].id);
  const sectionRefs = useRef({});
  const observerRef = useRef(null);

  function registerRef(id, el) {
    if (el) sectionRefs.current[id] = el;
  }

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  function scrollToSection(id) {
    sectionRefs.current[id]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setActiveId(id);
  }

  return (
    <div
      className="flex h-full overflow-hidden"
      style={{ background: "var(--color-surface-base)" }}
    >
      {/* Sidebar */}
      <aside
        className="hidden md:flex flex-col shrink-0 w-64 h-full overflow-y-auto p-4"
        style={{ borderRight: "1px solid var(--color-surface-border)" }}
      >
        <div className="px-2 mb-4">
          <h1
            className="text-sm font-bold"
            style={{
              color: "var(--color-text-primary)",
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "-0.2px",
            }}
          >
            Documentação
          </h1>
          <p
            className="text-[11px] mt-0.5"
            style={{ color: "var(--color-text-ghost)" }}
          >
            Como a OrionHub funciona
          </p>
        </div>

        <nav className="flex flex-col gap-4">
          {DOC_GROUPS.map((group) => (
            <div key={group.id} className="flex flex-col gap-1">
              <span
                className="px-3 text-[10px] font-bold uppercase mb-0.5"
                style={{
                  color: "var(--color-text-ghost)",
                  letterSpacing: "0.08em",
                }}
              >
                {group.title}
              </span>
              {group.sections.map((section) => (
                <NavItem
                  key={section.id}
                  section={section}
                  active={activeId === section.id}
                  onClick={() => scrollToSection(section.id)}
                />
              ))}
            </div>
          ))}
        </nav>
      </aside>

      {/* Conteúdo */}
      <main className="flex-1 h-full overflow-y-auto">
        <div className="max-w-2xl mx-auto p-6 flex flex-col gap-5">
          {/* Hero / manifesto */}
          <div
            style={{
              borderRadius: 14,
              border: "1px solid rgba(124,58,237,0.25)",
              background:
                "linear-gradient(160deg, rgba(124,58,237,0.08), rgba(124,58,237,0.02))",
              padding: "28px 28px",
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="size-4" style={{ color: "#A855F7" }} />
              <span
                className="text-xs font-semibold uppercase"
                style={{ color: "#A855F7", letterSpacing: "0.06em" }}
              >
                Como a OrionHub gera valor
              </span>
            </div>
            <h2
              className="text-xl font-bold mb-4"
              style={{
                color: "var(--color-text-primary)",
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: "-0.4px",
                lineHeight: 1.3,
              }}
            >
              Tecnologia só faz sentido quando resolve problemas reais.
            </h2>
            <div className="flex flex-col gap-3">
              {VALUE_MANIFESTO.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Grupos temáticos */}
          {DOC_GROUPS.map((group, index) => (
            <div key={group.id} className="flex flex-col gap-4">
              <GroupHeader group={group} index={index} />
              {group.sections.map((section) => (
                <DocSection
                  key={section.id}
                  section={section}
                  registerRef={registerRef}
                />
              ))}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
