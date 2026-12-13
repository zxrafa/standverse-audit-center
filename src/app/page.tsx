"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FileText, FolderKanban, HelpCircle, XCircle } from "lucide-react";
import { AUDIT_CATEGORIES } from "@/data/categories";
import { AUDIT_ISSUES } from "@/data";
import { useAudit } from "@/context/AuditContext";
import { CategoryIcon } from "@/components/Badges";

export default function HomePage() {
  const { decisions, stats, getCategoryStats, hydrated } = useAudit();

  const nextPending = AUDIT_ISSUES.find((issue) => (decisions[issue.id]?.status ?? "pendente") === "pendente");
  const startHref = nextPending ? `/revisao/${nextPending.id}` : `/revisao/${AUDIT_ISSUES[0].id}`;

  const metricCards = [
    { label: "Categorias", value: AUDIT_CATEGORIES.length, tone: "text-zinc-100" },
    { label: "Problemas", value: stats.total, tone: "text-zinc-100" },
    { label: "Decisões feitas", value: hydrated ? stats.decided : 0, tone: "text-emerald-400" },
    { label: "Aprovadas", value: hydrated ? stats.approved : 0, tone: "text-emerald-300", icon: CheckCircle2 },
    { label: "Rejeitadas", value: hydrated ? stats.rejected : 0, tone: "text-red-300", icon: XCircle },
    { label: "Pendentes", value: hydrated ? stats.pending : stats.total, tone: "text-amber-300", icon: Clock },
  ];

  return (
    <div className="animate-step space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Auditoria pronta para revisão
          </span>
          <span className="rounded-full border border-white/10 bg-zinc-900 px-2.5 py-1 font-mono text-zinc-300">
            Servidor: Standverse | Bot
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          Standverse Audit Center
        </h1>

        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          Uma análise completa da organização, identidade visual, permissões e experiência do Standverse. Revise cada ponto e decida quais melhorias devem ser implementadas.
        </p>

        <div className="mt-5 rounded-xl border border-white/8 bg-[#0c0c0f] p-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-zinc-300">Progresso geral da revisão</span>
            <span className="font-mono text-emerald-400">
              {hydrated ? `${stats.decided} de ${stats.total} revisados (${stats.progressPct}%)` : `0 de ${stats.total} (0%)`}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${hydrated ? stats.progressPct : 0}%` }}
            />
          </div>
          {hydrated && stats.review > 0 && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-amber-300">
              <HelpCircle className="h-3.5 w-3.5 shrink-0" />
              {stats.review} {stats.review === 1 ? "item marcado" : "itens marcados"} para revisar/modificar proposta.
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <Link
            href={startHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
          >
            <span>{hydrated && stats.decided > 0 && nextPending ? "Continuar revisão" : "Começar revisão"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/categorias"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/12 bg-zinc-900 px-4 py-3 text-sm font-medium text-zinc-100 transition hover:border-white/20 hover:bg-zinc-800"
          >
            <FolderKanban className="h-4 w-4 text-zinc-400" />
            <span>Explorar por categoria</span>
          </Link>

          <Link
            href="/relatorio"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/12 bg-zinc-900 px-4 py-3 text-sm font-medium text-zinc-100 transition hover:border-white/20 hover:bg-zinc-800"
          >
            <FileText className="h-4 w-4 text-zinc-400" />
            <span>Resumo e exportação</span>
          </Link>
        </div>
      </section>

      <section aria-label="Indicadores da auditoria" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {metricCards.map((item) => (
          <div key={item.label} className="rounded-xl border border-white/8 bg-[#111114] p-4">
            <div className="text-xs text-zinc-400">{item.label}</div>
            <div className={`mt-1.5 font-mono text-2xl font-semibold ${item.tone}`}>{item.value}</div>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-zinc-100 sm:text-lg">Categorias da auditoria</h2>
          <Link href="/categorias" className="text-xs font-medium text-emerald-400 hover:underline">
            Ver todas
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIT_CATEGORIES.map((cat) => {
            const cStats = getCategoryStats(cat.id);
            return (
              <Link
                key={cat.id}
                href={`/categorias/${cat.id}`}
                className="group rounded-xl border border-white/8 bg-[#111114] p-4 transition hover:border-emerald-500/35 hover:bg-[#151519]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-900">
                    <CategoryIcon icon={cat.icon} className="h-4 w-4 text-emerald-400" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                    {hydrated ? `${cStats.decided}/${cStats.total}` : `0/${cStats.total}`}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-semibold text-zinc-100 group-hover:text-emerald-300">
                  {cat.order}. {cat.shortName}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">{cat.description}</p>
                <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${hydrated ? cStats.progressPct : 0}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
