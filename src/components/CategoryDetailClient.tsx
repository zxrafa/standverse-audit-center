"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CATEGORY_MAP } from "@/data/categories";
import { getIssuesByCategory } from "@/data";
import { useAudit } from "@/context/AuditContext";
import { CategoryId, DecisionStatus } from "@/types/audit";
import { CategoryIcon, PriorityBadge, StatusBadge } from "@/components/Badges";

export function CategoryDetailClient({ categoryId }: { categoryId: CategoryId }) {
  const category = CATEGORY_MAP[categoryId];
  const { getDecision, getCategoryStats, hydrated } = useAudit();
  const [filter, setFilter] = useState<"todos" | DecisionStatus>("todos");

  const issues = useMemo(() => getIssuesByCategory(category.id), [category.id]);
  const cStats = getCategoryStats(category.id);
  const filtered = issues.filter((issue) => {
    if (filter === "todos") return true;
    return getDecision(issue.id).status === filter;
  });

  return (
    <div className="animate-step space-y-5">
      <Link
        href="/categorias"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Voltar para categorias</span>
      </Link>

      <div className="rounded-2xl border border-white/10 bg-[#111114] p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900">
            <CategoryIcon icon={category.icon} className="h-5 w-5 text-emerald-400" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-lg font-semibold text-zinc-50 sm:text-xl">
              {category.order}. {category.name}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              {category.description}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
          <span className="font-mono text-xs text-zinc-400">
            {hydrated ? `${cStats.decided}/${cStats.total} revisados (${cStats.progressPct}%)` : `0/${cStats.total}`}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(["todos", "pendente", "aprovado", "rejeitado", "revisar"] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`min-h-8 rounded-lg border px-2.5 py-1 text-xs font-medium capitalize transition ${
                  filter === st
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                    : "border-white/10 bg-zinc-900 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((issue) => {
          const dec = getDecision(issue.id);
          return (
            <Link
              key={issue.id}
              href={`/revisao/${issue.id}`}
              className="block rounded-xl border border-white/8 bg-[#111114] p-4 transition hover:border-emerald-500/35 hover:bg-[#151519]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-zinc-400">{issue.id}</span>
                  <PriorityBadge priority={issue.priority} />
                  <StatusBadge status={hydrated ? dec.status : "pendente"} />
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-500" />
              </div>

              <h2 className="mt-2.5 text-sm font-semibold text-zinc-100 sm:text-base">{issue.title}</h2>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">{issue.finding}</p>
            </Link>
          );
        })}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-white/8 bg-[#111114] p-6 text-center text-sm text-zinc-400">
            Nenhum item nesta categoria com o filtro selecionado.
          </div>
        )}
      </div>
    </div>
  );
}
