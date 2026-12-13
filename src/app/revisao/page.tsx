"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AUDIT_ISSUES } from "@/data";
import { useAudit } from "@/context/AuditContext";

export default function RevisaoIndexPage() {
  const router = useRouter();
  const { decisions, hydrated } = useAudit();

  useEffect(() => {
    if (!hydrated) return;
    const nextPending = AUDIT_ISSUES.find(
      (issue) => (decisions[issue.id]?.status ?? "pendente") === "pendente"
    );
    const target = nextPending ?? AUDIT_ISSUES[0];
    router.replace(`/revisao/${target.id}`);
  }, [decisions, hydrated, router]);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111114] p-6 text-center text-sm text-zinc-400">
      Carregando próximo item da revisão...
    </div>
  );
}
