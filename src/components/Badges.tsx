import {
  Bot,
  Compass,
  FolderTree,
  MessageSquareWarning,
  ShieldAlert,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Users,
} from "lucide-react";
import { AuditCategory, DecisionStatus, Priority } from "@/types/audit";

const PRIORITY_STYLES: Record<Priority, { label: string; cls: string }> = {
  critico: {
    label: "Crítico",
    cls: "border-red-500/35 bg-red-500/10 text-red-300",
  },
  alto: {
    label: "Alto",
    cls: "border-amber-500/35 bg-amber-500/10 text-amber-300",
  },
  medio: {
    label: "Médio",
    cls: "border-sky-500/35 bg-sky-500/10 text-sky-300",
  },
  baixo: {
    label: "Baixo",
    cls: "border-zinc-500/35 bg-zinc-500/10 text-zinc-300",
  },
};

const STATUS_STYLES: Record<DecisionStatus, { label: string; cls: string }> = {
  aprovado: {
    label: "Aprovado",
    cls: "border-emerald-500/40 bg-emerald-500/12 text-emerald-300",
  },
  rejeitado: {
    label: "Rejeitado",
    cls: "border-red-500/40 bg-red-500/12 text-red-300",
  },
  revisar: {
    label: "Revisar",
    cls: "border-amber-500/40 bg-amber-500/12 text-amber-300",
  },
  pendente: {
    label: "Pendente",
    cls: "border-white/10 bg-zinc-900 text-zinc-400",
  },
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { label, cls } = PRIORITY_STYLES[priority];
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${cls}`}>
      {label}
    </span>
  );
}

export function StatusBadge({ status }: { status: DecisionStatus }) {
  const { label, cls } = STATUS_STYLES[status];
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${cls}`}>
      {label}
    </span>
  );
}

export function CategoryIcon({
  icon,
  className = "h-5 w-5 text-emerald-400",
}: {
  icon: AuditCategory["icon"];
  className?: string;
}) {
  switch (icon) {
    case "Sparkles":
      return <Sparkles className={className} />;
    case "FolderTree":
      return <FolderTree className={className} />;
    case "MessageSquareWarning":
      return <MessageSquareWarning className={className} />;
    case "ShieldAlert":
      return <ShieldAlert className={className} />;
    case "Users":
      return <Users className={className} />;
    case "Bot":
      return <Bot className={className} />;
    case "Smile":
      return <Smile className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "SlidersHorizontal":
      return <SlidersHorizontal className={className} />;
  }
}
