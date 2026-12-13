export type CategoryId =
  | "identidade"
  | "organizacao"
  | "comunicacao"
  | "permissoes"
  | "cargos"
  | "bots"
  | "emojis"
  | "experiencia"
  | "configuracoes";

export type Priority = "critico" | "alto" | "medio" | "baixo";

export type DecisionStatus = "pendente" | "aprovado" | "rejeitado" | "revisar";

export type VisualType =
  | "identity-card"
  | "channel-compare"
  | "message-mockup"
  | "permission-matrix"
  | "role-hierarchy"
  | "bot-map"
  | "asset-inventory"
  | "onboarding-flow";

export interface VisualItem {
  label: string;
  detail?: string;
  tone?: "neutral" | "danger" | "warning" | "ok";
}

export interface VisualPayload {
  caption: string;
  beforeTitle?: string;
  afterTitle?: string;
  beforeItems?: VisualItem[];
  afterItems?: VisualItem[];
  mockupAuthor?: string;
  mockupChannel?: string;
  mockupBefore?: string;
  mockupAfter?: string;
  groups?: {
    title: string;
    items: VisualItem[];
  }[];
}

export interface AuditIssue {
  id: string;
  category: CategoryId;
  title: string;
  priority: Priority;
  finding: string;
  evidence: string;
  verificationNote?: string;
  impact: string;
  recommendation: string;
  visualType: VisualType;
  visual: VisualPayload;
  question: string;
  options: string[];
}

export interface AuditCategory {
  id: CategoryId;
  order: number;
  name: string;
  shortName: string;
  description: string;
  icon:
    | "Sparkles"
    | "FolderTree"
    | "MessageSquareWarning"
    | "ShieldAlert"
    | "Users"
    | "Bot"
    | "Smile"
    | "Compass"
    | "SlidersHorizontal";
}

export interface IssueDecision {
  status: DecisionStatus;
  selectedOption?: string;
  notes?: string;
  updatedAt: string;
}

export type DecisionsMap = Record<string, IssueDecision>;
