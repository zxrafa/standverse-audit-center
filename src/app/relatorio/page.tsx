"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Download, FileCode2, Printer, RotateCcw } from "lucide-react";
import { CATEGORY_MAP } from "@/data/categories";
import { AUDIT_ISSUES } from "@/data";
import { useAudit } from "@/context/AuditContext";
import { DecisionStatus } from "@/types/audit";
import { buildCopyableReport, buildHtmlReport, buildJsonReport, downloadFile } from "@/lib/report";
import { PriorityBadge, StatusBadge } from "@/components/Badges";

export default function ReportPage() {
  const { decisions, stats, resetAll, hydrated } = useAudit();
  const [filter, setFilter] = useState<"todos" | DecisionStatus>("todos");
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const filteredIssues = AUDIT_ISSUES.filter((issue) => {
    if (filter === "todos") return true;
    return (decisions[issue.id]?.status ?? "pendente") === filter;
  });

  const handleCopy = async () => {
    const text = buildCopyableReport(decisions);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      downloadFile(text, "standverse-audit-report.txt", "text/plain;charset=utf-8");
    }
  };

  return (
    <div className="animate-step space-y-6">
      <section className="print-card rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
              Relatório final e decisões
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Servidor: <span className="font-mono text-zinc-200">Standverse | Bot</span> · Revise suas decisões, copie o texto completo ou exporte para envio.
            </p>
          </div>
          <span className="self-start rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
            {hydrated ? `${stats.decided}/${stats.total} revisados` : `0/${stats.total}`}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div className="rounded-xl border border-white/8 bg-[#0c0c0f] p-3">
            <div className="text-xs text-zinc-400">Total</div>
            <div className="mt-1 font-mono text-xl font-semibold text-zinc-100">{stats.total}</div>
          </div>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3">
            <div className="text-xs text-emerald-300">Aprovadas</div>
            <div className="mt-1 font-mono text-xl font-semibold text-emerald-300">{hydrated ? stats.approved : 0}</div>
          </div>
          <div className="rounded-xl border border-red-500/20 bg-red-500/[0.06] p-3">
            <div className="text-xs text-red-300">Rejeitadas</div>
            <div className="mt-1 font-mono text-xl font-semibold text-red-300">{hydrated ? stats.rejected : 0}</div>
          </div>
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-3">
            <div className="text-xs text-amber-300">Para revisar</div>
            <div className="mt-1 font-mono text-xl font-semibold text-amber-300">{hydrated ? stats.review : 0}</div>
          </div>
          <div className="col-span-2 rounded-xl border border-white/8 bg-[#0c0c0f] p-3 sm:col-span-1">
            <div className="text-xs text-zinc-400">Pendentes</div>
            <div className="mt-1 font-mono text-xl font-semibold text-zinc-300">
              {hydrated ? stats.pending : stats.total}
            </div>
          </div>
        </div>

        <div className="no-print mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? "Relatório copiado!" : "Copiar relatório completo"}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              downloadFile(
                buildJsonReport(decisions),
                "standverse-audit-decisions.json",
                "application/json;charset=utf-8"
              )
            }
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/12 bg-zinc-900 px-4 py-3 text-sm font-medium text-zinc-100 transition hover:bg-zinc-800"
          >
            <FileCode2 className="h-4 w-4 text-zinc-400" />
            <span>Baixar JSON</span>
          </button>

          <button
            type="button"
            onClick={() =>
              downloadFile(
                buildHtmlReport(decisions),
                "standverse-audit-report.html",
                "text/html;charset=utf-8"
              )
            }
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/12 bg-zinc-900 px-4 py-3 text-sm font-medium text-zinc-100 transition hover:bg-zinc-800"
          >
            <Download className="h-4 w-4 text-zinc-400" />
            <span>Baixar HTML</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/12 bg-zinc-900 px-4 py-3 text-sm font-medium text-zinc-100 transition hover:bg-zinc-800"
          >
            <Printer className="h-4 w-4 text-zinc-400" />
            <span>Imprimir / PDF</span>
          </button>
        </div>
      </section>

      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(["todos", "aprovado", "revisar", "rejeitado", "pendente"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`min-h-9 rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition ${
                filter === st
                  ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                  : "border-white/10 bg-zinc-900 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-zinc-400 hover:border-red-500/35 hover:text-red-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Limpar decisões</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetAll();
                setConfirmReset(false);
              }}
              className="min-h-9 rounded-lg border border-red-500/40 bg-red-500/15 px-3 py-1.5 text-xs font-medium text-red-200"
            >
              Confirmar limpeza
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="min-h-9 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-zinc-400"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>

      <section className="space-y-3">
        {filteredIssues.map((issue) => {
          const dec = decisions[issue.id];
          const st = hydrated && dec ? dec.status : "pendente";
          const cat = CATEGORY_MAP[issue.category];
          const formattedDate =
            hydrated && dec?.updatedAt
              ? new Date(dec.updatedAt).toLocaleString("pt-BR", {
                  dateStyle: "short",
                  timeStyle: "short",
                })
              : "Não decidido";

          return (
            <article
              key={issue.id}
              className="print-card rounded-xl border border-white/8 bg-[#111114] p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-zinc-400">{issue.id}</span>
                  <span className="text-xs text-zinc-400">{cat.shortName}</span>
                  <PriorityBadge priority={issue.priority} />
                  <StatusBadge status={st} />
                </div>
                <Link
                  href={`/revisao/${issue.id}`}
                  className="no-print text-xs font-medium text-emerald-400 hover:underline"
                >
                  Editar decisão
                </Link>
              </div>

              <h2 className="mt-2.5 text-sm font-semibold text-zinc-100 sm:text-base">{issue.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{issue.finding}</p>

              <div className="mt-3 grid gap-2 rounded-lg border border-white/8 bg-[#0c0c0f] p-3 text-xs sm:grid-cols-2">
                <div>
                  <span className="text-zinc-500">Proposta:</span>{" "}
                  <span className="text-zinc-200">{issue.recommendation}</span>
                </div>
                <div>
                  <span className="text-zinc-500">Resposta escolhida:</span>{" "}
                  <span className="font-medium text-emerald-300">
                    {hydrated && dec?.selectedOption ? dec.selectedOption : "Nenhuma"}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-500">Observações:</span>{" "}
                  <span className="text-zinc-200">
                    {hydrated && dec?.notes ? dec.notes : "Nenhuma"}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-500">Data da decisão:</span>{" "}
                  <span className="font-mono text-zinc-300">{formattedDate}</span>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
