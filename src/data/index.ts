import { AUDIT_CATEGORIES } from "./categories";
import { ISSUES_BOTS_ASSETS } from "./issues-bots-assets";
import { ISSUES_COMM_EXP } from "./issues-comm-exp";
import { ISSUES_IDENTITY_ORG } from "./issues-identity-org";
import { ISSUES_SECURITY_ROLES } from "./issues-security-roles";
import { AuditIssue, CategoryId } from "@/types/audit";

const ALL_RAW: AuditIssue[] = [
  ...ISSUES_IDENTITY_ORG,
  ...ISSUES_COMM_EXP,
  ...ISSUES_SECURITY_ROLES,
  ...ISSUES_BOTS_ASSETS,
];

const CATEGORY_ORDER = new Map(AUDIT_CATEGORIES.map((c) => [c.id, c.order]));

export const AUDIT_ISSUES: AuditIssue[] = [...ALL_RAW].sort(
  (a, b) => (CATEGORY_ORDER.get(a.category) ?? 99) - (CATEGORY_ORDER.get(b.category) ?? 99)
);

export function getIssueById(id: string): AuditIssue | undefined {
  return AUDIT_ISSUES.find((issue) => issue.id === id);
}

export function getIssuesByCategory(categoryId: CategoryId): AuditIssue[] {
  return AUDIT_ISSUES.filter((issue) => issue.category === categoryId);
}

export function getAdjacentIssues(id: string): {
  prev: AuditIssue | null;
  next: AuditIssue | null;
  index: number;
} {
  const index = AUDIT_ISSUES.findIndex((i) => i.id === id);
  if (index === -1) return { prev: null, next: null, index: -1 };
  return {
    prev: index > 0 ? AUDIT_ISSUES[index - 1] : null,
    next: index < AUDIT_ISSUES.length - 1 ? AUDIT_ISSUES[index + 1] : null,
    index,
  };
}
