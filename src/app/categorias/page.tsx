"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AUDIT_CATEGORIES } from "@/data/categories";
import { getIssuesByCategory } from "@/data";
import { useAudit } from "@/context/AuditContext";
import { CategoryIcon } from "@/components/Badges";

export default function CategoriesPage() {
  const { getCategoryStats, hydrated } = useAudit();

  return (
    <div className="animate-step space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
            Central de categorias
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Escolha uma área específica para revisar ou avance na ordem recomendada da auditoria.
          </p>
        </div>
        <Link
          href="/revisao"
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400 sm:text-sm"
        >
          <span>Continuar revisão guiada</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {AUDIT_CATEGORIES.map((cat) => {
          const cStats = getCategoryStats(cat.id);
          const firstIssue = getIssuesByCategory(cat.id)[0];

          return (
            <div
              key={cat.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111114] p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-zinc-900">
                    <CategoryIcon icon={cat.icon} className="h-5 w-5 text-emerald-400" />
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      hydrated && cStats.pending === 0
                        ? "border-emerald-500/35 bg-emerald-500/12 text-emerald-300"
                        : "border-amber-500/30 bg-amber-500/10 text-amber-300"
                    }`}
                  >
                    {hydrated
                      ? cStats.pending === 0
                        ? "Concluída"
                        : `${cStats.pending} pendente${cStats.pending > 1 ? "s" : ""}`
                      : `${cStats.total} pendentes`}
                  </span>
                </div>

                <h2 className="mt-4 text-base font-semibold text-zinc-100">
                  {cat.order}. {cat.name}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{cat.description}</p>
              </div>

              <div className="mt-5 space-y-3">
                <div>
                  <div className="mb-1.5 flex justify-between font-mono text-[11px] text-zinc-400">
                    <span>
                      {hydrated ? cStats.decided : 0} de {cStats.total} revisados
                    </span>
                    <span className="text-emerald-400">{hydrated ? `${cStats.progressPct}%` : "0%"}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${hydrated ? cStats.progressPct : 0}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    href={`/categorias/${cat.id}`}
                    className="inline-flex min-h-10 flex-1 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800"
                  >
                    Ver lista ({cStats.total})
                  </Link>
                  {firstIssue && (
                    <Link
                      href={`/revisao/${firstIssue.id}`}
                      className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
                    >
                      <span>Revisar</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
