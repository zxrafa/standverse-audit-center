import { AuditIssue } from "@/types/audit";

export const ISSUES_SECURITY_ROLES: AuditIssue[] = [
  // =========================================================
  // 4. PERMISSÕES E SEGURANÇA
  // =========================================================
  {
    id: "PRM-01",
    category: "permissoes",
    title: "Canal `moderator-only` (`public_updates_channel_id`) fora da categoria Staff",
    priority: "medio",
    finding: "O campo `public_updates_channel_id` do servidor aponta para `moderator-only` (`1581367725903847496`), que possui `DENY VIEW_CHANNEL` para `@everyone`, mas está fora da categoria `bizarre | staff` (`parent_id: None`).",
    evidence: "API `guild.public_updates_channel_id = '1581367725903847496'`; canal com `parent_id: None` e overwrite `@everyone DENY=[VIEW_CHANNEL]`, contendo mensagens de `automod` e `Community Updates`.",
    verificationNote: "Validar no Discord quais cargos de equipe (`JOJO`, `King of the government`, `Governors-General`, `Official guards`) têm acesso ao canal e se o comportamento esperado é mantê-lo exclusivo da moderação.",
    impact: "Em servidores Comunidade, `public_updates_channel_id` deve mesmo ser oculto ao público; porém mantê-lo fora da categoria Staff desorganiza a hierarquia da equipe e pode confundir novos moderadores.",
    recommendation: "Manter `DENY VIEW_CHANNEL` para `@everyone` e mover `moderator-only` para dentro da categoria `bizarre | staff`.",
    visualType: "permission-matrix",
    visual: {
      caption: "Mapeamento de visibilidade e localização do canal de atualizações da comunidade.",
      beforeTitle: "Estado na API",
      afterTitle: "Ajuste seguro",
      beforeItems: [
        { label: "moderator-only (public_updates_channel_id)", detail: "parent_id: None (fora de Staff)", tone: "warning" },
        { label: "@everyone", detail: "DENY VIEW_CHANNEL (oculto ao público)", tone: "ok" },
      ],
      afterItems: [
        { label: "Mover para bizarre | staff", detail: "Preserva public_updates_channel_id e acesso restrito", tone: "ok" },
      ],
    },
    question: "Confirmar movimentação de `moderator-only` para a categoria Staff?",
    options: [
      "Sim, mover para Staff mantendo oculto de @everyone",
      "Validar permissões da equipe no Discord antes de mover",
      "Manter na raiz como está",
    ],
  },
  {
    id: "PRM-02",
    category: "permissoes",
    title: "`『😂』memes-staff` e `『✨』admin-events` sem bloqueio de visualização para `@everyone`",
    priority: "critico",
    finding: "Os canais `『😂』memes-staff` (`1576749937436397568`) e `『✨』admin-events` (`1576750151131730100`) possuem nomes de área interna/administrativa, porém suas sobrescritas negam apenas `SEND_MESSAGES` para `@everyone` (nenhum `DENY VIEW_CHANNEL`), e suas categorias pai também não bloqueiam visualização.",
    evidence: "Overwrites coletadas: `memes-staff` (categoria `bizarre | interaction`) -> `@everyone DENY=[SEND_MESSAGES]`; `admin-events` (categoria `bizarre | bot`) -> `@everyone DENY=[SEND_MESSAGES]`.",
    verificationNote: "Validar diretamente no Discord (usando 'Ver servidor como @everyone / Civil') se há alguma regra externa ou se ambos estão de fato visíveis para qualquer membro novo.",
    impact: "Caso a intenção fosse manter esses canais internos, qualquer membro comum consegue ler todas as mensagens; se forem canais públicos, os nomes causam falsa impressão de vazamento de área administrativa.",
    recommendation: "Se forem internos: mover para `bizarre | staff` com `DENY VIEW_CHANNEL`. Se forem públicos (`admin-events` hoje publica drops para `@everyone`): renomear para nomes públicos claros.",
    visualType: "permission-matrix",
    visual: {
      caption: "Comparação entre permissão de leitura (`VIEW_CHANNEL`) e envio (`SEND_MESSAGES`).",
      beforeTitle: "Permissões coletadas na API",
      afterTitle: "Decisão necessária",
      beforeItems: [
        { label: "『😂』memes-staff", detail: "VIEW_CHANNEL: herdado (permitido) | SEND_MESSAGES: negado", tone: "danger" },
        { label: "『✨』admin-events", detail: "VIEW_CHANNEL: herdado (permitido) | SEND_MESSAGES: negado", tone: "danger" },
      ],
      afterItems: [
        { label: "Se privado: DENY VIEW_CHANNEL", detail: "Oculta totalmente de @everyone e Civil", tone: "ok" },
        { label: "Se público: Renomear canal", detail: "Remover 'staff'/'admin' do nome", tone: "ok" },
      ],
    },
    question: "Qual deve ser a visibilidade de `memes-staff` e `admin-events`?",
    options: [
      "Tornar memes-staff privado (Staff) e renomear admin-events para público",
      "Tornar ambos privados (exclusivos da equipe)",
      "Validar no Discord primeiro com 'Ver como membro'",
    ],
  },
  {
    id: "PRM-03",
    category: "permissoes",
    title: "Permissões globais amplas em `@everyone` e ausência de bloqueio de comandos fora dos canais de bot",
    priority: "alto",
    finding: "O cargo `@everyone` (`1271866552552449`) possui `CREATE_INSTANT_INVITE`, `VIEW_CHANNEL`, `SEND_MESSAGES`, `READ_MESSAGE_HISTORY`, `CONNECT`, `USE_VAD`, `USE_APPLICATION_COMMANDS`, `REQUEST_TO_SPEAK`, `SEND_MESSAGES_IN_THREADS`, `USE_EMBEDDED_ACTIVITIES`, `USE_SOUNDBOARD` e `USE_EXTERNAL_APPS`. Nenhum canal de texto comum possui `DENY USE_APPLICATION_COMMANDS`.",
    evidence: "Bitmask `@everyone`: `1271866552552449`; além disso `Civil` (54 membros) libera `ATTACH_FILES`. Os 17 canais somente leitura bloqueiam apenas `SEND_MESSAGES` (e `welcome` bloqueia `SEND_MESSAGES_IN_THREADS`).",
    verificationNote: "Validar no Discord se comandos de barra ainda podem ser disparados em `#chat-global` ou threads públicas por membros sem cargo elevado.",
    impact: "Como `USE_APPLICATION_COMMANDS` e `USE_EXTERNAL_APPS` estão liberados globalmente, membros novos conseguem acionar comandos em canais errados (motivo da ameaça de mute em `#bizarre-warnings`), além de poder usar soundboard/atividades sem controle.",
    recommendation: "Manter `USE_APPLICATION_COMMANDS` liberado apenas nos canais de comandos (`commands-1`, `commands-2`) e negar nos demais canais públicos, além de revisar `USE_EXTERNAL_APPS`, `USE_SOUNDBOARD` e `CREATE_INSTANT_INVITE` em `@everyone` conforme a política do servidor.",
    visualType: "permission-matrix",
    visual: {
      caption: "Permissões ativas no cargo base `@everyone` e impacto por canal.",
      beforeTitle: "Ativo hoje em @everyone",
      afterTitle: "Ajuste granular sugerido",
      beforeItems: [
        { label: "USE_APPLICATION_COMMANDS", detail: "Liberado em todo canal onde o membro escreve", tone: "danger" },
        { label: "USE_EXTERNAL_APPS / USE_SOUNDBOARD / USE_EMBEDDED_ACTIVITIES", detail: "Habilitados globalmente para qualquer novato", tone: "warning" },
        { label: "CREATE_INSTANT_INVITE", detail: "Permite gerar convites avulsos (31 convites ativos)", tone: "warning" },
      ],
      afterItems: [
        { label: "Negar USE_APPLICATION_COMMANDS no chat-global", detail: "Permite apenas em #commands-1 e #commands-2", tone: "ok" },
        { label: "Revisar soundboard, external apps e convites", detail: "Liberar conforme progressão ou manter só o necessário", tone: "ok" },
      ],
    },
    question: "Como deseja restringir as permissões globais de `@everyone`?",
    options: [
      "Bloquear comandos fora de #commands e revisar soundboard/external apps/convites",
      "Bloquear apenas comandos fora de #commands",
      "Validar no Discord antes de alterar permissões de @everyone",
    ],
  },
  {
    id: "PRM-04",
    category: "permissoes",
    title: "Nível MFA (`0`), nível de verificação (`1`) e revisão de segurança da comunidade",
    priority: "alto",
    finding: "O servidor está configurado com `mfa_level: 0` (autenticação em dois fatores não exigida para ações administrativas), `verification_level: 1` (apenas e-mail verificado) e `explicit_content_filter: 2` (verificação de mídia para todos os membros).",
    evidence: "API `guild`: `mfa_level: 0`, `verification_level: 1`, `explicit_content_filter: 2`, `default_message_notifications: 1` (apenas menções).",
    verificationNote: "Ativar `mfa_level: 1` impede que moderadores/admins sem 2FA na conta Discord executem ações administrativas (kick, ban, gerenciar cargos/canais). Confirmar antes se toda a staff possui 2FA ativo.",
    impact: "Combinado com vários cargos e bots com permissão `ADMINISTRATOR`, `mfa_level: 0` aumenta o risco de comprometimento do servidor caso alguma conta de staff seja invadida.",
    recommendation: "Manter `explicit_content_filter: 2`, solicitar que a equipe ative 2FA para habilitar `mfa_level: 1` e avaliar `verification_level: 2` (5 minutos no servidor) se houver entrada de alts/raids.",
    visualType: "permission-matrix",
    visual: {
      caption: "Painel de parâmetros nativos de segurança do servidor na API.",
      beforeTitle: "Configuração atual",
      afterTitle: "Endurecimento recomendado",
      beforeItems: [
        { label: "mfa_level: 0", detail: "2FA não exigido para equipe com poderes altos", tone: "danger" },
        { label: "verification_level: 1", detail: "Apenas e-mail verificado", tone: "warning" },
        { label: "explicit_content_filter: 2", detail: "Filtro de mídia ativo para todos", tone: "ok" },
      ],
      afterItems: [
        { label: "Habilitar mfa_level: 1", detail: "Após confirmar 2FA ativo em toda a staff", tone: "ok" },
        { label: "Avaliar verification_level: 2", detail: "Proteção adicional contra contas recém-criadas", tone: "ok" },
      ],
    },
    question: "Qual nível de proteção de conta e moderação deseja adotar?",
    options: [
      "Ativar exigência de 2FA para moderação (após avisar staff) + revisar verificação",
      "Aumentar apenas verification_level para 2 (Médio)",
      "Manter mfa_level 0 e verification_level 1 por enquanto",
    ],
  },

  // =========================================================
  // 5. CARGOS E HIERARQUIA
  // =========================================================
  {
    id: "CRG-01",
    category: "cargos",
    title: "Excesso de cargos e bots com `ADMINISTRATOR` (14 cargos administrativos)",
    priority: "critico",
    finding: "Dos 33 cargos do servidor, 14 possuem `ADMINISTRATOR`: `JOJO` (2), `King of the government` (2), `Governors-General` (4), `General government bots` (10 membros) e 9 cargos gerenciados individuais de bots (`GS Defender`, `Loritta`, `Jockie Music` x3, `Sapphire`, `Ticket King`, `ProBot ✨`, `Standverse`, `RafaDEV`). `Official guards` (4 membros) possui `MODERATE_MEMBERS` e `VIEW_AUDIT_LOG`.",
    evidence: "Listagem completa dos 33 cargos na API `/roles` cruzada com `/members`.",
    verificationNote: "Não remover `ADMINISTRATOR` de bots ou cargos de equipe de forma indiscriminada sem validar antes no Discord quais permissões cada bot realmente exige para funcionar.",
    impact: "Qualquer vulnerabilidade ou token comprometido de um bot de música/utilidade (como as 3 instâncias do Jockie Music) tem controle total do servidor.",
    recommendation: "Auditar bot por bot no Discord para substituir `ADMINISTRATOR` pelas permissões específicas necessárias e concentrar `ADMINISTRATOR` apenas no núcleo máximo da administração.",
    visualType: "role-hierarchy",
    visual: {
      caption: "Distribuição completa dos 33 cargos agrupados por função.",
      groups: [
        {
          title: "Administração & Moderação",
          items: [
            { label: "JOJO (pos 31 · 2m)", detail: "ADMINISTRATOR · #0c0e0f", tone: "danger" },
            { label: "King of the government (pos 30 · 2m)", detail: "ADMINISTRATOR · #95a5a6", tone: "danger" },
            { label: "Governors-General (pos 29 · 4m)", detail: "ADMINISTRATOR · #641221", tone: "danger" },
            { label: "Official guards (pos 28 · 4m)", detail: "MODERATE_MEMBERS + VIEW_AUDIT_LOG · #7d00ff", tone: "ok" },
          ],
        },
        {
          title: "Bots (cargo agrupado + 12 gerenciados)",
          items: [
            { label: "General government bots (pos 27 · 10m)", detail: "ADMINISTRATOR · #5f89ff", tone: "danger" },
            { label: "9 bots com ADMINISTRATOR", detail: "GS Defender, Loritta, Jockie (3x), Sapphire, Ticket King, ProBot ✨, Standverse, RafaDEV", tone: "danger" },
            { label: "DISBOARD.org & GiveawayBot", detail: "Sem ADMINISTRATOR (permissões específicas)", tone: "ok" },
          ],
        },
        {
          title: "Progressão, Comunidade, Pings & Outros",
          items: [
            { label: "Progressão (6 cargos)", detail: "Elite (0), Joestar (0), Warrior (0), Stand user (1), Fighter (1), Peasant (3), Commoner (54)", tone: "neutral" },
            { label: "Comunidade", detail: "Server Booster (7), fanart creator (2), Civil (54), @everyone (60)", tone: "neutral" },
            { label: "Notificações & Legado", detail: "Ping Eventos (3), Revive Chat (3), Sneak Peak (7), Drops (4) | Parceiros da família joestar (1)", tone: "warning" },
          ],
        },
      ],
    },
    question: "Como deseja proceder com os cargos com permissão `ADMINISTRATOR`?",
    options: [
      "Auditar cada bot/cargo no Discord e reduzir Administrator ao mínimo necessário",
      "Remover Administrator apenas dos bots de música primeiro",
      "Manter permissões atuais até validar dependências",
    ],
  },
  {
    id: "CRG-02",
    category: "cargos",
    title: "Sobreposição `Commoner` vs `Civil` (54 membros cada) e cargo `Elite` sem vantagens práticas",
    priority: "medio",
    finding: "`Commoner` (pos 18, cor `#000000`, sem permissões) e `Civil` (pos 17, cor `#206694`, com `VIEW_CHANNEL`, `SEND_MESSAGES`, `ATTACH_FILES`, `READ_MESSAGE_HISTORY`, `SEND_MESSAGES_IN_THREADS`) possuem exatamente **54 membros cada**. Já `Elite` (pos 24, 0 membros) tem apenas `CREATE_INSTANT_INVITE`, `VIEW_CHANNEL` e `CHANGE_NICKNAME`.",
    evidence: "Contagem de membros por cargo na API `/members`: `Commoner = 54`, `Civil = 54`, `Peasant = 3`, `Fighter = 1`, `Stand user = 1`, `Warrior = 0`, `Joestar = 0`, `Elite = 0`.",
    impact: "Dois cargos base atribuídos igualmente a 54 membros duplicam a lista de cargos; `Elite` promete status alto, mas possui menos permissões práticas de envio que `Civil` e zero membros.",
    recommendation: "Definir função única para `Civil` vs `Commoner` (unificar se forem redundantes) e atribuir benefícios reais aos cargos de progressão (`Stand user`..`Elite`, como mudar apelido, enviar imagens ou threads).",
    visualType: "role-hierarchy",
    visual: {
      caption: "Comparação de membros e permissões na trilha de progressão e cargos base.",
      groups: [
        {
          title: "Cargos Base (sobrepostos)",
          items: [
            { label: "Commoner (54 membros)", detail: "Cor preta #000000 · perms: 0", tone: "warning" },
            { label: "Civil (54 membros)", detail: "Cor #206694 · libera ATTACH_FILES e threads", tone: "neutral" },
          ],
        },
        {
          title: "Trilha de Progressão (Loritta XP)",
          items: [
            { label: "Elite (0m) / Joestar (0m) / Warrior (0m)", detail: "Elite só tem invite + view + nickname", tone: "warning" },
            { label: "Stand user (1m) / Fighter (1m) / Peasant (3m)", detail: "Todos com perms: 0 (apenas visual)", tone: "neutral" },
          ],
        },
      ],
    },
    question: "Como deseja reorganizar `Commoner`, `Civil` e a trilha de progressão?",
    options: [
      "Unificar Commoner/Civil e dar benefícios claros aos cargos de XP (ex.: nickname, mídia)",
      "Manter ambos e revisar apenas permissões da trilha de progressão",
      "Manter como está",
    ],
  },
  {
    id: "CRG-03",
    category: "cargos",
    title: "Cores repetidas (`#000000`), cargo legado (`Parceiros da família joestar`) e contagem de Boosters",
    priority: "baixo",
    finding: "15 dos 33 cargos usam cor padrão `#000000` (incluindo `Commoner`, `Peasant`, `Fighter`, `Parceiros da família joestar` e todos os bots individuais); existe um cargo legado `Parceiros da família joestar` (pos 02, 1 membro, perms 0); `Server Booster` tem 7 membros enquanto `premium_subscription_count` é 14.",
    evidence: "API `/roles` e `/members`: `JOJO` usa `#0c0e0f` (quase preto); `Server Booster` (`1580336334277443785`) em 7 usuários, `guild.premium_subscription_count = 14` (um membro pode aplicar 2+ boosts).",
    verificationNote: "A diferença entre 7 membros com cargo `Server Booster` e 14 boosts totais é compatível com usuários dando múltiplos boosts (2 por conta com Nitro); confirmar apenas se algum booster perdeu o cargo.",
    impact: "Muitos cargos sem cor distinta reduzem legibilidade visual no chat/lista; cargo de outro tema (`família joestar`) parece resquício antigo.",
    recommendation: "Definir paleta de cores coerente para os cargos de progressão e bots, validar/remover ou renomear `Parceiros da família joestar` para `Parceiros` e padronizar nomenclatura dos cargos de Ping.",
    visualType: "role-hierarchy",
    visual: {
      caption: "Diagnóstico visual de cores, cargo legado e boosters.",
      groups: [
        {
          title: "Cores & Legado",
          items: [
            { label: "Commoner / Peasant / Fighter (#000000)", detail: "Sem diferenciação cromática entre níveis iniciais", tone: "warning" },
            { label: "Parceiros da família joestar (1 membro)", detail: "Pos 02 · #000000 · possível resquício de nome antigo", tone: "warning" },
          ],
        },
        {
          title: "Boosts (Validação)",
          items: [
            { label: "7 membros Server Booster vs 14 boosts", detail: "Normal quando usuários aplicam 2+ boosts cada; apenas validar", tone: "ok" },
          ],
        },
      ],
    },
    question: "Quais ajustes visuais de cargos deseja aprovar?",
    options: [
      "Padronizar paleta de cores + renomear/remover 'Parceiros da família joestar'",
      "Atualizar apenas cores da progressão e padronizar Pings",
      "Manter nomes e cores atuais",
    ],
  },
];
