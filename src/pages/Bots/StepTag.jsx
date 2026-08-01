import { StopCircle, UserCog } from "lucide-react";

export function StepTag({ isFirst, closesConversation, handsOffToHuman }) {
  if (closesConversation && handsOffToHuman) {
    return (
      <span
        className="flex items-center gap-1 rounded-full px-2 py-0.5"
        style={{
          fontSize: 10.5,
          fontWeight: 600,
          color: "#FBBF24",
          background: "rgba(251,191,36,0.1)",
        }}
      >
        <UserCog className="size-2.5" /> Encerra ou transfere
      </span>
    );
  }
  if (handsOffToHuman) {
    return (
      <span
        className="flex items-center gap-1 rounded-full px-2 py-0.5"
        style={{
          fontSize: 10.5,
          fontWeight: 600,
          color: "#60A5FA",
          background: "rgba(96,165,250,0.1)",
        }}
      >
        <UserCog className="size-2.5" /> Transfere para humano
      </span>
    );
  }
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
