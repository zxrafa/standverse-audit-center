import { AUDIT_CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { AUDIT_ISSUES } from "@/data";
import { DecisionStatus, DecisionsMap } from "@/types/audit";

const STATUS_LABELS: Record<DecisionStatus, string> = {
  aprovado: "Aprovado",
  rejeitado: "Rejeitado",
  revisar: "Revisar / Modificar",
  pendente: "Pendente",
};

function formatIsoDate(iso?: string): string {
  if (!iso) return "Não decidido";
  try {
    return new Date(iso).toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildCopyableReport(decisions: DecisionsMap): string {
  const total = AUDIT_ISSUES.length;
  const counts = { aprovado: 0, rejeitado: 0, revisar: 0, pendente: 0 };
  for (const issue of AUDIT_ISSUES) {
    const st = decisions[issue.id]?.status ?? "pendente";
    counts[st] += 1;
  }

  const lines: string[] = [
    "# RELATÓRIO DE DECISÕES — STANDVERSE AUDIT CENTER",
    "Servidor: Standverse | Bot (ID: 1576747297004327003)",
    `Gerado em: ${new Date().toLocaleString("pt-BR")}`,
    `Resumo: ${total} problemas | Aprovados: ${counts.aprovado} | Rejeitados: ${counts.rejeitado} | Revisar: ${counts.revisar} | Pendentes: ${counts.pendente}`,
    "",
  ];

  for (const cat of AUDIT_CATEGORIES) {
    const items = AUDIT_ISSUES.filter((i) => i.category === cat.id);
    if (!items.length) continue;
    lines.push(`## ${cat.order}. ${cat.name}`);
    lines.push("");
    for (const issue of items) {
      const dec = decisions[issue.id];
      const st = dec?.status ?? "pendente";
      lines.push(`### [${issue.id}] ${issue.title} (${issue.priority.toUpperCase()})`);
      lines.push(`- Categoria: ${cat.name}`);
      lines.push(`- Descrição do achado: ${issue.finding}`);
      lines.push(`- Proposta apresentada: ${issue.recommendation}`);
      lines.push(`- Decisão: ${STATUS_LABELS[st]}`);
      lines.push(`- Resposta escolhida: ${dec?.selectedOption || "Nenhuma"}`);
      lines.push(`- Observações: ${dec?.notes || "Nenhuma"}`);
      lines.push(`- Data da decisão: ${formatIsoDate(dec?.updatedAt)}`);
      lines.push("");
    }
  }

  return lines.join("\n");
}

export function buildJsonReport(decisions: DecisionsMap): string {
  const items = AUDIT_ISSUES.map((issue) => {
    const dec = decisions[issue.id];
    return {
      id: issue.id,
      categoria: CATEGORY_MAP[issue.category].name,
      prioridade: issue.priority,
      titulo: issue.title,
      descricao: issue.finding,
      evidencia: issue.evidence,
      proposta: issue.recommendation,
      pergunta: issue.question,
      decisao: dec?.status ?? "pendente",
      respostaEscolhida: dec?.selectedOption ?? null,
      observacoes: dec?.notes ?? null,
      dataDecisao: dec?.updatedAt || null,
    };
  });

  return JSON.stringify(
    {
      projeto: "Standverse Audit Center",
      servidor: "Standverse | Bot",
      servidorId: "1576747297004327003",
      exportadoEm: new Date().toISOString(),
      totalProblemas: items.length,
      itens: items,
    },
    null,
    2
  );
}

export function buildHtmlReport(decisions: DecisionsMap): string {
  const rows = AUDIT_ISSUES.map((issue) => {
    const dec = decisions[issue.id];
    const st = dec?.status ?? "pendente";
    const cat = CATEGORY_MAP[issue.category].name;
    return `
      <article class="card">
        <div class="meta">
          <span class="badge">${escapeHtml(issue.id)}</span>
          <span class="badge">${escapeHtml(cat)}</span>
          <span class="badge prio-${issue.priority}">${escapeHtml(issue.priority.toUpperCase())}</span>
          <span class="badge status-${st}">${escapeHtml(STATUS_LABELS[st])}</span>
        </div>
        <h3>${escapeHtml(issue.title)}</h3>
        <p><strong>Achado:</strong> ${escapeHtml(issue.finding)}</p>
        <p><strong>Proposta:</strong> ${escapeHtml(issue.recommendation)}</p>
        <p><strong>Resposta escolhida:</strong> ${escapeHtml(dec?.selectedOption || "Nenhuma")}</p>
        <p><strong>Observações:</strong> ${escapeHtml(dec?.notes || "Nenhuma")}</p>
        <p class="date">Data da decisão: ${escapeHtml(formatIsoDate(dec?.updatedAt))}</p>
      </article>
    `;
  }).join("");

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Standverse Audit Center — Relatório Final</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #09090b; color: #fafafa; margin: 0; padding: 24px; line-height: 1.5; }
    .wrap { max-width: 960px; margin: 0 auto; }
    h1 { margin: 0 0 6px; font-size: 24px; }
    .sub { color: #a1a1aa; margin: 0 0 24px; font-size: 14px; }
    .card { background: #111114; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 16px; margin-bottom: 14px; }
    .meta { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
    .badge { font-size: 11px; padding: 3px 8px; border-radius: 999px; background: #18181b; border: 1px solid rgba(255,255,255,0.12); font-weight: 600; }
    .status-aprovado { color: #34d399; border-color: rgba(16,185,129,0.4); }
    .status-rejeitado { color: #f87171; border-color: rgba(239,68,68,0.4); }
    .status-revisar { color: #fbbf24; border-color: rgba(245,158,11,0.4); }
    h3 { margin: 0 0 8px; font-size: 16px; }
    p { margin: 4px 0; font-size: 13px; color: #d4d4d8; }
    .date { color: #71717a; font-size: 12px; margin-top: 8px; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Standverse Audit Center — Relatório Final</h1>
    <p class="sub">Servidor analisado: Standverse | Bot · Exportado em ${escapeHtml(new Date().toLocaleString("pt-BR"))}</p>
    ${rows}
  </div>
</body>
</html>`;
}

export function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
