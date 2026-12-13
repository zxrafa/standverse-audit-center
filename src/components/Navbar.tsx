"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckSquare, FileText, FolderKanban, LayoutDashboard } from "lucide-react";
import { useAudit } from "@/context/AuditContext";

const NAV_ITEMS = [
  { href: "/", label: "Início", icon: LayoutDashboard },
  { href: "/categorias", label: "Categorias", icon: FolderKanban },
  { href: "/revisao", label: "Revisão", icon: CheckSquare },
  { href: "/relatorio", label: "Relatório", icon: FileText },
];

export function Navbar() {
  const pathname = usePathname();
  const { stats, hydrated } = useAudit();

  return (
    <header className="no-print sticky top-0 z-30 border-b border-white/8 bg-[#09090b]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7l7-4z" />
                <path d="M9.5 12.2l1.8 1.8 3.5-3.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight text-zinc-100">
                Standverse Audit Center
              </span>
              <span className="block text-[11px] text-zinc-400">Standverse | Bot</span>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:hidden">
            <span className="rounded-full border border-white/10 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-emerald-400">
              {hydrated ? `${stats.decided}/${stats.total}` : `0/${stats.total}`}
            </span>
          </div>
        </div>

        <nav className="grid grid-cols-4 gap-1.5 sm:flex sm:items-center sm:gap-1" aria-label="Navegação principal">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                className={`flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors sm:min-h-9 sm:px-3 sm:text-sm ${
                  active
                    ? "border border-emerald-500/30 bg-emerald-500/12 text-emerald-300"
                    : "border border-transparent text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <div className="w-28">
            <div className="mb-1 flex justify-between font-mono text-[11px] text-zinc-400">
              <span>Progresso</span>
              <span className="text-emerald-400">{hydrated ? `${stats.progressPct}%` : "0%"}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${hydrated ? stats.progressPct : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="h-0.5 w-full bg-zinc-900 sm:hidden">
        <div
          className="h-full bg-emerald-500 transition-all duration-300"
          style={{ width: `${hydrated ? stats.progressPct : 0}%` }}
        />
      </div>
    </header>
  );
}
