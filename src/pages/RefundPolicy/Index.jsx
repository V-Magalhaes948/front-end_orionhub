import { ShieldCheck, Undo2 } from "lucide-react";
import { REFUND_SECTIONS, GUARANTEE } from "@/data/refundPolicyContent";
import { CONTACT } from "@/data/supportContent";

function RefundSection({ section }) {
  return (
    <article
      id={section.id}
      style={{
        borderRadius: 12,
        border: "1px solid var(--color-surface-border)",
        background: "var(--color-surface-raised)",
        padding: "22px 26px",
      }}
    >
      <div className="flex items-center gap-3 mb-3">
        <span
          className="flex items-center justify-center size-8 rounded-full shrink-0 text-xs font-bold"
          style={{
            background: "rgba(124,58,237,0.1)",
            color: "#A855F7",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          {section.number}
        </span>
        <h2
          className="text-base font-bold"
          style={{
            color: "var(--color-text-primary)",
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "-0.2px",
          }}
        >
          {section.title}
        </h2>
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

export function RefundPolicy() {
  return (
    <div
      className="h-full overflow-y-auto"
      style={{ background: "var(--color-surface-base)" }}
    >
      <div className="max-w-2xl mx-auto p-6 flex flex-col gap-5">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Undo2 className="size-4" style={{ color: "#A855F7" }} />
            <span
              className="text-xs font-semibold uppercase"
              style={{ color: "#A855F7", letterSpacing: "0.06em" }}
            >
              Política de Reembolso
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
            Como funcionam cancelamentos e reembolsos
          </h1>
          <p
            className="text-sm mt-1"
            style={{ color: "var(--color-text-ghost)" }}
          >
            Válida para todos os planos e serviços contratados na OrionHub.
          </p>
        </div>

        {/* Garantia de 7 dias — destaque */}
        <div
          style={{
            borderRadius: 14,
            border: "1px solid rgba(34,197,94,0.3)",
            background:
              "linear-gradient(160deg, rgba(34,197,94,0.09), rgba(34,197,94,0.02))",
            padding: "22px 26px",
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="size-4" style={{ color: "#22c55e" }} />
            <h2
              className="text-sm font-bold uppercase"
              style={{ color: "#22c55e", letterSpacing: "0.06em" }}
            >
              {GUARANTEE.title}
            </h2>
          </div>
          <p
            className="text-sm leading-relaxed mb-2"
            style={{ color: "var(--color-text-primary)" }}
          >
            {GUARANTEE.body}
          </p>
          <p
            className="text-xs leading-relaxed"
            style={{ color: "var(--color-text-ghost)" }}
          >
            {GUARANTEE.note}
          </p>
        </div>

        {/* Seções numeradas */}
        <div className="flex flex-col gap-4">
          {REFUND_SECTIONS.map((section) => (
            <RefundSection key={section.id} section={section} />
          ))}
        </div>

        {/* Dúvidas -> contato */}
        <div
          className="flex items-center justify-between gap-4 flex-wrap"
          style={{
            borderRadius: 12,
            border: "1px solid var(--color-surface-border)",
            background: "var(--color-surface-raised)",
            padding: "16px 20px",
          }}
        >
          <p
            className="text-sm"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Ficou com alguma dúvida sobre reembolso?
          </p>
          <a
            href={`https://wa.me/${CONTACT.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold"
            style={{ color: "#A855F7", textDecoration: "none" }}
          >
            Falar no WhatsApp →
          </a>
        </div>
      </div>
    </div>
  );
}
