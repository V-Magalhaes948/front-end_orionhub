import { useState } from "react";
import {
  Phone,
  Mail,
  MessageCircle,
  ChevronDown,
  LifeBuoy,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT, FAQ_GROUPS } from "@/data/supportContent";

/**
 * Item de contato em destaque. Usado pros três canais (WhatsApp, telefone,
 * e-mail) — o WhatsApp fica marcado como principal porque é o canal real
 * de atendimento da OrionHub.
 */
function ContactMethod({ icon: Icon, label, value, href, primary }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="flex items-center gap-3 flex-1 min-w-[220px] transition-transform"
      style={{
        borderRadius: 12,
        padding: "16px 18px",
        textDecoration: "none",
        border: primary
          ? "1px solid rgba(34,197,94,0.35)"
          : "1px solid var(--color-surface-border)",
        background: primary
          ? "rgba(34,197,94,0.08)"
          : "var(--color-surface-raised)",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-1px)")
      }
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      <span
        className="flex items-center justify-center size-10 rounded-full shrink-0"
        style={{
          background: primary ? "rgba(34,197,94,0.15)" : "rgba(124,58,237,0.1)",
        }}
      >
        <Icon
          className="size-4.5"
          style={{ color: primary ? "#22c55e" : "#A855F7" }}
        />
      </span>
      <div className="flex flex-col min-w-0">
        <span
          className="text-[11px] font-semibold uppercase"
          style={{ color: "var(--color-text-ghost)", letterSpacing: "0.05em" }}
        >
          {label}
        </span>
        <span
          className="text-sm font-bold truncate"
          style={{
            color: "var(--color-text-primary)",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          {value}
        </span>
      </div>
    </a>
  );
}

/** Linha de preço reutilizada dentro da resposta "Quanto custa?". */
function PriceRow({ label, value, highlight }) {
  return (
    <div
      className="flex items-center justify-between"
      style={{
        padding: "10px 14px",
        borderRadius: 8,
        background: highlight
          ? "rgba(124,58,237,0.06)"
          : "var(--color-surface-base)",
        border: "1px solid var(--color-surface-border)",
      }}
    >
      <span
        className="text-xs"
        style={{ color: "var(--color-text-secondary)" }}
      >
        {label}
      </span>
      <span
        className="text-xs font-bold"
        style={{ color: highlight ? "#A855F7" : "var(--color-text-primary)" }}
      >
        {value}
      </span>
    </div>
  );
}

/** Uma pergunta do FAQ, em acordeão (abre/fecha sozinha). */
function FaqItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        borderRadius: 10,
        border: "1px solid var(--color-surface-border)",
        background: "var(--color-surface-raised)",
        overflow: "hidden",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 text-left"
        style={{
          padding: "14px 16px",
          border: "none",
          background: "transparent",
          cursor: "pointer",
        }}
      >
        <span
          className="text-sm font-semibold"
          style={{ color: "var(--color-text-primary)" }}
        >
          {item.question}
        </span>
        <ChevronDown
          className="size-4 shrink-0 transition-transform"
          style={{
            color: "var(--color-text-ghost)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>

      {open && (
        <div
          style={{
            padding: "0 16px 16px",
            borderTop: "1px solid var(--color-surface-border)",
          }}
        >
          <div style={{ paddingTop: 12 }}>
            {item.pricing ? (
              <div className="flex flex-col gap-2">
                <PriceRow
                  label={item.pricing.automacao.label}
                  value={item.pricing.automacao.value}
                />
                <PriceRow
                  label={item.pricing.site.label}
                  value={item.pricing.site.value}
                />
                {item.pricing.pacotes.map((p) => (
                  <PriceRow
                    key={p.label}
                    label={p.label}
                    value={p.value}
                    highlight
                  />
                ))}
              </div>
            ) : (
              <>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {item.answer}
                </p>
                {item.link && (
                  <Link
                    to={item.link.to}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold mt-3"
                    style={{ color: "#A855F7", textDecoration: "none" }}
                  >
                    {item.link.label} <ArrowRight className="size-3" />
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function Support() {
  return (
    <div
      className="h-full overflow-y-auto"
      style={{ background: "var(--color-surface-base)" }}
    >
      <div className="max-w-2xl mx-auto p-6 flex flex-col gap-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <LifeBuoy className="size-4" style={{ color: "#A855F7" }} />
            <span
              className="text-xs font-semibold uppercase"
              style={{ color: "#A855F7", letterSpacing: "0.06em" }}
            >
              Suporte
            </span>
          </div>
          <h1
            className="text-xl font-bold"
            style={{
              color: "var(--color-text-primary)",
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "-0.4px",
            }}
          >
            Precisa de ajuda? Fale com a gente.
          </h1>
          <p
            className="text-sm mt-1"
            style={{ color: "var(--color-text-ghost)" }}
          >
            Respondemos por WhatsApp, telefone ou e-mail.
          </p>
        </div>

        {/* Contato em destaque */}
        <div className="flex flex-wrap gap-3">
          <ContactMethod
            icon={MessageCircle}
            label="WhatsApp"
            value={CONTACT.whatsappDisplay}
            href={`https://wa.me/${CONTACT.whatsappNumber}`}
            primary
          />
          <ContactMethod
            icon={Phone}
            label="Telefone"
            value={CONTACT.whatsappDisplay}
            href={`tel:+${CONTACT.whatsappNumber}`}
          />
          <ContactMethod
            icon={Mail}
            label="E-mail"
            value={CONTACT.email}
            href={`mailto:${CONTACT.email}`}
          />
        </div>

        {/* FAQ */}
        <div className="flex flex-col gap-6 mt-2">
          {FAQ_GROUPS.map((group) => (
            <div key={group.id} className="flex flex-col gap-2.5">
              <h2
                className="text-xs font-bold uppercase px-1"
                style={{
                  color: "var(--color-text-ghost)",
                  letterSpacing: "0.08em",
                }}
              >
                {group.title}
              </h2>
              {group.items.map((item) => (
                <FaqItem key={item.id} item={item} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
