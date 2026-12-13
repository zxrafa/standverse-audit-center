"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AUDIT_ISSUES, getIssuesByCategory } from "@/data";
import { CategoryId, DecisionStatus, DecisionsMap, IssueDecision } from "@/types/audit";

const STORAGE_KEY = "standverse_audit_decisions_v1";

interface AuditStats {
  total: number;
  decided: number;
  approved: number;
  rejected: number;
  review: number;
  pending: number;
  progressPct: number;
}

interface AuditContextValue {
  decisions: DecisionsMap;
  hydrated: boolean;
  getDecision: (issueId: string) => IssueDecision;
  saveDecision: (
    issueId: string,
    payload: { status: DecisionStatus; selectedOption?: string; notes?: string }
  ) => void;
  resetAll: () => void;
  stats: AuditStats;
  getCategoryStats: (categoryId: CategoryId) => AuditStats;
}

const DEFAULT_DECISION: IssueDecision = {
  status: "pendente",
  updatedAt: "",
};

const EMPTY_DECISIONS: DecisionsMap = {};
const AuditContext = createContext<AuditContextValue | null>(null);

function readStoredDecisions(): DecisionsMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_DECISIONS;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as DecisionsMap) : EMPTY_DECISIONS;
  } catch {
    return EMPTY_DECISIONS;
  }
}

function computeStats(issueIds: string[], decisions: DecisionsMap): AuditStats {
  let approved = 0;
  let rejected = 0;
  let review = 0;
  let pending = 0;

  for (const id of issueIds) {
    const status = decisions[id]?.status ?? "pendente";
    if (status === "aprovado") approved += 1;
    else if (status === "rejeitado") rejected += 1;
    else if (status === "revisar") review += 1;
    else pending += 1;
  }

  const total = issueIds.length;
  const decided = total - pending;
  const progressPct = total > 0 ? Math.round((decided / total) * 100) : 0;
  return { total, decided, approved, rejected, review, pending, progressPct };
}

export function AuditProvider({ children }: { children: React.ReactNode }) {
  const [decisions, setDecisions] = useState<DecisionsMap>(EMPTY_DECISIONS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      setDecisions(readStoredDecisions());
      setHydrated(true);
    });

    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === STORAGE_KEY) {
        setDecisions(readStoredDecisions());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      active = false;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const persist = useCallback((next: DecisionsMap) => {
    setDecisions(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const saveDecision = useCallback(
    (
      issueId: string,
      payload: { status: DecisionStatus; selectedOption?: string; notes?: string }
    ) => {
      const next: DecisionsMap = {
        ...readStoredDecisions(),
        [issueId]: {
          status: payload.status,
          selectedOption: payload.selectedOption?.trim() || undefined,
          notes: payload.notes?.trim() || undefined,
          updatedAt: new Date().toISOString(),
        },
      };
      persist(next);
    },
    [persist]
  );

  const resetAll = useCallback(() => {
    persist(EMPTY_DECISIONS);
  }, [persist]);

  const getDecision = useCallback(
    (issueId: string): IssueDecision => decisions[issueId] ?? DEFAULT_DECISION,
    [decisions]
  );

  const allIds = useMemo(() => AUDIT_ISSUES.map((i) => i.id), []);
  const stats = useMemo(() => computeStats(allIds, decisions), [allIds, decisions]);

  const getCategoryStats = useCallback(
    (categoryId: CategoryId) => {
      const ids = getIssuesByCategory(categoryId).map((i) => i.id);
      return computeStats(ids, decisions);
    },
    [decisions]
  );

  const value = useMemo(
    () => ({
      decisions,
      hydrated,
      getDecision,
      saveDecision,
      resetAll,
      stats,
      getCategoryStats,
    }),
    [decisions, hydrated, getDecision, saveDecision, resetAll, stats, getCategoryStats]
  );

  return <AuditContext.Provider value={value}>{children}</AuditContext.Provider>;
}

export function useAudit() {
  const ctx = useContext(AuditContext);
  if (!ctx) throw new Error("useAudit must be used inside AuditProvider");
  return ctx;
}
