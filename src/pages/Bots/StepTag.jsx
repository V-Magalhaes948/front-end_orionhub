import { StopCircle } from "lucide-react";

export function StepTag({ isFirst, closesConversation }) {
  if (closesConversation) {
    return (
      <span
        className="flex items-center gap-1 rounded-full px-2 py-0.5"
        style={{
          fontSize: 10.5,
          fontWeight: 600,
          color: "#4ADE80",
          background: "rgba(74,222,128,0.1)",
        }}
      >
        <StopCircle className="size-2.5" /> Encerra a conversa
      </span>
    );
  }
  if (isFirst) {
    return (
      <span
        className="rounded-full px-2 py-0.5"
        style={{
          fontSize: 10.5,
          fontWeight: 600,
          color: "#A78BFA",
          background: "rgba(167,139,250,0.1)",
        }}
      >
        Início
      </span>
    );
  }
  return null;
}
