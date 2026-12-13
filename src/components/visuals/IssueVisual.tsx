import { ArrowDown, ArrowRight, Bot, Hash, Lock, Shield, Users } from "lucide-react";
import { VisualItem, VisualPayload, VisualType } from "@/types/audit";

const TONE_CLS: Record<NonNullable<VisualItem["tone"]>, string> = {
  neutral: "border-white/8 bg-zinc-900/80 text-zinc-200",
  danger: "border-red-500/30 bg-red-500/10 text-red-200",
  warning: "border-amber-500/30 bg-amber-500/10 text-amber-200",
  ok: "border-emerald-500/30 bg-emerald-500/10 text-emerald-200",
};

const DOT_CLS: Record<NonNullable<VisualItem["tone"]>, string> = {
  neutral: "bg-zinc-500",
  danger: "bg-red-400",
  warning: "bg-amber-400",
  ok: "bg-emerald-400",
};

function VisualList({ title, items, icon }: { title?: string; items?: VisualItem[]; icon?: React.ReactNode }) {
  if (!items?.length) return null;
  return (
    <div className="rounded-xl border border-white/8 bg-[#0c0c0f] p-3.5">
      {title && (
        <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {icon}
          <span>{title}</span>
        </div>
      )}
      <div className="space-y-2">
        {items.map((item, idx) => {
          const tone = item.tone ?? "neutral";
          return (
            <div key={idx} className={`rounded-lg border px-3 py-2 text-xs ${TONE_CLS[tone]}`}>
              <div className="flex items-start gap-2">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${DOT_CLS[tone]}`} />
                <div className="min-w-0 flex-1">
                  <div className="font-mono font-medium break-words">{item.label}</div>
                  {item.detail && <div className="mt-0.5 text-[11px] opacity-80 break-words">{item.detail}</div>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function IssueVisual({ type, data }: { type: VisualType; data: VisualPayload }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#111114] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Representação visual
        </span>
        <span className="text-[11px] text-zinc-500">{data.caption}</span>
      </div>

      {type === "message-mockup" ? (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-red-500/25 bg-[#0c0c0f] p-3.5">
            <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-400">
              <span className="flex items-center gap-1.5 font-mono text-zinc-300">
                <Hash className="h-3.5 w-3.5 text-zinc-500" />
                {data.mockupChannel}
              </span>
              <span className="rounded bg-red-500/15 px-1.5 py-0.5 text-[10px] font-medium text-red-300">
                Atual
              </span>
            </div>
            <div className="rounded-lg border-l-2 border-red-400 bg-zinc-900/90 p-3">
              <div className="mb-1 text-xs font-semibold text-zinc-200">{data.mockupAuthor}</div>
              <p className="font-mono text-xs leading-relaxed text-zinc-300 break-words">
                {data.mockupBefore}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/25 bg-[#0c0c0f] p-3.5">
            <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-400">
              <span className="flex items-center gap-1.5 font-mono text-zinc-300">
                <Hash className="h-3.5 w-3.5 text-emerald-400" />
                {data.mockupChannel}
              </span>
              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-300">
                Proposta
              </span>
            </div>
            <div className="rounded-lg border-l-2 border-emerald-400 bg-zinc-900/90 p-3">
              <div className="mb-1 text-xs font-semibold text-emerald-300">{data.mockupAuthor}</div>
              <p className="text-xs leading-relaxed text-zinc-200 break-words">{data.mockupAfter}</p>
            </div>
          </div>
        </div>
      ) : data.groups?.length ? (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {data.groups.map((group, idx) => (
            <VisualList
              key={idx}
              title={group.title}
              items={group.items}
              icon={
                type === "bot-map" ? (
                  <Bot className="h-3.5 w-3.5 text-emerald-400" />
                ) : type === "role-hierarchy" ? (
                  <Users className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Shield className="h-3.5 w-3.5 text-emerald-400" />
                )
              }
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3 md:flex-row md:items-stretch">
          <div className="min-w-0 flex-1">
            <VisualList
              title={data.beforeTitle}
              items={data.beforeItems}
              icon={type === "permission-matrix" ? <Lock className="h-3.5 w-3.5 text-amber-400" /> : undefined}
            />
          </div>
          {data.afterItems?.length ? (
            <>
              <div className="flex items-center justify-center text-zinc-500">
                <ArrowDown className="h-4 w-4 md:hidden" />
                <ArrowRight className="hidden h-4 w-4 md:block" />
              </div>
              <div className="min-w-0 flex-1">
                <VisualList
                  title={data.afterTitle}
                  items={data.afterItems}
                  icon={type === "permission-matrix" ? <Shield className="h-3.5 w-3.5 text-emerald-400" /> : undefined}
                />
              </div>
            </>
          ) : null}
        </div>
      )}
    </div>
  );
}
