"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  HelpCircle,
  SearchCheck,
  Wrench,
  XCircle,
} from "lucide-react";
import { CATEGORY_MAP } from "@/data/categories";
import { AUDIT_ISSUES, getAdjacentIssues } from "@/data";
import { useAudit } from "@/context/AuditContext";
import { AuditIssue, DecisionStatus } from "@/types/audit";
import { PriorityBadge, StatusBadge } from "@/components/Badges";
import { IssueVisual } from "@/components/visuals/IssueVisual";

export function IssueReviewClient({ issue }: { issue: AuditIssue }) {
  const router = useRouter();
  const { getDecision, saveDecision, hydrated } = useAudit();
  const currentDec = getDecision(issue.id);
  const category = CATEGORY_MAP[issue.category];
  const { prev, next, index } = getAdjacentIssues(issue.id);

  const [draftOption, setDraftOption] = useState<string | null>(null);
  const [draftNotes, setDraftNotes] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string>("");

  const selectedOption =
    draftOption ?? (hydrated ? currentDec.selectedOption : undefined) ?? issue.options[0] ?? "";
  const notes = draftNotes ?? (hydrated ? currentDec.notes : undefined) ?? "";

  const handleDecision = (status: DecisionStatus) => {
    const chosen = selectedOption || issue.options[0];
    saveDecision(issue.id, {
      status,
      selectedOption: status === "pendente" ? undefined : chosen,
      notes,
    });
    const labels: Record<DecisionStatus, string> = {
      aprovado: "Melhoria aprovada e salva.",
      rejeitado: "Melhoria rejeitada e registrada.",
      revisar: "Marcado para revisar/modificar proposta.",
      pendente: "Deixado como pendente.",
    };
    setSavedNotice(labels[status]);
  };

  const activeStatus = hydrated ? currentDec.status : "pendente";

  return (
    <div className="animate-step space-y-5 pb-24 sm:pb-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href={`/categorias/${issue.category}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{category.shortName}</span>
        </Link>
        <span className="font-mono text-xs text-zinc-400">
          Item {index + 1} de {AUDIT_ISSUES.length}
        </span>
      </div>

      {/* 1. Identificação */}
      <section className="rounded-2xl border border-white/10 bg-[#111114] p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-white/10 bg-zinc-900 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-300">
            {issue.id}
          </span>
          <span className="text-xs font-medium text-emerald-400">{category.name}</span>
          <PriorityBadge priority={issue.priority} />
          <StatusBadge status={activeStatus} />
        </div>
        <h1 className="mt-3 text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
          {issue.title}
        </h1>
      </section>

      {/* 2. Representação visual */}
      <IssueVisual type={issue.visualType} data={issue.visual} />

      {/* 3. O que foi encontrado? & 4. Por que é um problema? */}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-[#111114] p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300">
            <SearchCheck className="h-4 w-4 text-emerald-400" />
            <h2>O que foi encontrado?</h2>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">{issue.finding}</p>
          <div className="mt-3 rounded-xl border border-white/8 bg-[#0c0c0f] p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Evidência disponível
            </div>
            <p className="mt-1 font-mono text-xs leading-relaxed text-zinc-300 break-words">
              {issue.evidence}
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#111114] p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300">
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            <h2>Por que isso é um problema?</h2>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">{issue.impact}</p>

          {issue.verificationNote && (
            <div className="mt-3 rounded-xl border border-amber-500/25 bg-amber-500/8 p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                O que precisa ser verificado
              </div>
              <p className="mt-1 text-xs leading-relaxed text-amber-100/90">{issue.verificationNote}</p>
            </div>
          )}
        </section>
      </div>

      {/* 5. Solução recomendada */}
      <section className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.04] p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
          <Wrench className="h-4 w-4" />
          <h2>Solução recomendada</h2>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-100">{issue.recommendation}</p>
      </section>

      {/* 6. Decisão do responsável */}
      <section className="rounded-2xl border border-white/12 bg-[#111114] p-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Decisão do responsável
        </div>
        <h2 className="mt-1.5 text-base font-semibold text-zinc-50 sm:text-lg">
          {issue.question}
        </h2>

        <div className="mt-3 space-y-2" role="radiogroup" aria-label={issue.question}>
          {issue.options.map((opt) => {
            const checked = selectedOption === opt;
            return (
              <button
                key={opt}
                type="button"
                role="radio"
                aria-checked={checked}
                onClick={() => setDraftOption(opt)}
                className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                  checked
                    ? "border-emerald-500/50 bg-emerald-500/12 text-zinc-50"
                    : "border-white/10 bg-[#0c0c0f] text-zinc-300 hover:border-white/20"
                }`}
              >
                <span className="leading-snug">{opt}</span>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    checked ? "border-emerald-400 bg-emerald-500 text-zinc-950" : "border-zinc-600"
                  }`}
                >
                  {checked && <Check className="h-3.5 w-3.5" />}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <label htmlFor={`notes-${issue.id}`} className="block text-xs font-medium text-zinc-400">
            Motivo ou observações (opcional)
          </label>
          <textarea
            id={`notes-${issue.id}`}
            rows={2}
            value={notes}
            onChange={(e) => setDraftNotes(e.target.value)}
            placeholder="Anote ajustes desejados, motivo de rejeição ou lembretes para validação no Discord..."
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0c0c0f] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none"
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => handleDecision("aprovado")}
            className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
              activeStatus === "aprovado"
                ? "bg-emerald-500 text-zinc-950 ring-2 ring-emerald-400/50"
                : "bg-emerald-500/90 text-zinc-950 hover:bg-emerald-400"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Aprovar melhoria</span>
          </button>

          <button
            type="button"
            onClick={() => handleDecision("rejeitado")}
            className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
              activeStatus === "rejeitado"
                ? "border-red-500 bg-red-500/20 text-red-200"
                : "border-red-500/35 bg-red-500/10 text-red-300 hover:bg-red-500/20"
            }`}
          >
            <XCircle className="h-4 w-4" />
            <span>Rejeitar melhoria</span>
          </button>

          <button
            type="button"
            onClick={() => handleDecision("revisar")}
            className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${
              activeStatus === "revisar"
                ? "border-amber-500 bg-amber-500/20 text-amber-200"
                : "border-amber-500/35 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20"
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            <span>Quero revisar ou modificar</span>
          </button>

          <button
            type="button"
            onClick={() => handleDecision("pendente")}
            className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${
              activeStatus === "pendente"
                ? "border-white/25 bg-zinc-800 text-zinc-100"
                : "border-white/10 bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>Deixar para decidir depois</span>
          </button>
        </div>

        {savedNotice && (
          <div
            role="status"
            className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200"
          >
            <span className="flex items-center gap-2 font-medium">
              <Check className="h-4 w-4 text-emerald-400" />
              {savedNotice}
            </span>
            {next && (
              <button
                type="button"
                onClick={() => router.push(`/revisao/${next.id}`)}
                className="inline-flex items-center gap-1 font-semibold text-emerald-300 hover:underline"
              >
                <span>Ir para {next.id}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </section>

      {/* Navegação fixa mobile-friendly */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-[#09090b]/95 px-4 py-3 backdrop-blur-md sm:static sm:border-t-0 sm:bg-transparent sm:p-0">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          {prev ? (
            <Link
              href={`/revisao/${prev.id}`}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800 sm:flex-none"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Anterior ({prev.id})</span>
            </Link>
          ) : (
            <span className="flex-1 sm:flex-none" />
          )}

          {next ? (
            <Link
              href={`/revisao/${next.id}`}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-100 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-white sm:flex-none"
            >
              <span>Próximo ({next.id})</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Link
              href="/relatorio"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400 sm:flex-none"
            >
              <FileText className="h-4 w-4" />
              <span>Ver relatório final</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
