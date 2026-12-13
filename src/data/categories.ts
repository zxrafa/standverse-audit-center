import { AuditCategory } from "@/types/audit";

export const AUDIT_CATEGORIES: AuditCategory[] = [
  {
    id: "identidade",
    order: 1,
    name: "Identidade e apresentação do servidor",
    shortName: "Identidade",
    description: "Nome do servidor, descrição ausente, idioma misto e primeira impressão.",
    icon: "Sparkles",
  },
  {
    id: "organizacao",
    order: 2,
    name: "Organização de canais e categorias",
    shortName: "Canais & Categorias",
    description: "Revisão individual dos 33 canais, 6 categorias, canais avulsos e calls.",
    icon: "FolderTree",
  },
  {
    id: "comunicacao",
    order: 3,
    name: "Comunicação e conteúdo",
    shortName: "Comunicação",
    description: "Mensagens quebradas, tom de avisos, economia mista e uso de pings.",
    icon: "MessageSquareWarning",
  },
  {
    id: "permissoes",
    order: 4,
    name: "Permissões e segurança",
    shortName: "Permissões",
    description: "Visibilidade de canais sensíveis, @everyone, MFA e configurações para validar.",
    icon: "ShieldAlert",
  },
  {
    id: "cargos",
    order: 5,
    name: "Cargos e hierarquia",
    shortName: "Cargos",
    description: "Análise visual dos 33 cargos agrupados por função, cores e sobreposições.",
    icon: "Users",
  },
  {
    id: "bots",
    order: 6,
    name: "Bots e integrações",
    shortName: "Bots & Integrações",
    description: "Os 12 bots, 13 integrações, comandos observados vs guia e tickets.",
    icon: "Bot",
  },
  {
    id: "emojis",
    order: 7,
    name: "Emojis e stickers",
    shortName: "Emojis & Stickers",
    description: "Inventário dos 8 emojis personalizados e 21 stickers com foco em padronização.",
    icon: "Smile",
  },
  {
    id: "experiencia",
    order: 8,
    name: "Experiência dos membros",
    shortName: "Experiência",
    description: "Fluxo de entrada, guia do bot, suporte, clareza do jogo e retenção.",
    icon: "Compass",
  },
  {
    id: "configuracoes",
    order: 9,
    name: "Configurações e funcionalidades do Discord",
    shortName: "Configurações",
    description: "Onboarding, Vanity URL, eventos, Welcome Screen, Widget e limites da coleta.",
    icon: "SlidersHorizontal",
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  AUDIT_CATEGORIES.map((c) => [c.id, c])
) as Record<AuditCategory["id"], AuditCategory>;
