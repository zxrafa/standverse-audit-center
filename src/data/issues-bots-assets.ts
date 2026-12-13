import { AuditIssue } from "@/types/audit";

export const ISSUES_BOTS_ASSETS: AuditIssue[] = [
  // =========================================================
  // 6. BOTS E INTEGRAÇÕES
  // =========================================================
  {
    id: "BOT-01",
    category: "bots",
    title: "12 bots, 13 integrações, sobreposição de utilitários e vínculo `Zephyr` / `RafaDEV`",
    priority: "alto",
    finding: "O servidor possui 12 contas de bot presentes e 13 integrações habilitadas (`ProBot ✨`, `GiveawayBot`, `Loritta`, `DISBOARD.org`, `Jockie Music` x3, `Sapphire`, `Ticket King`, `GS Defender`, `Zephyr` via integração `RafaDEV`, `Standverse` e a integração `Memo` sem conta de bot correspondente na lista de membros). Há sobreposição entre `Loritta`, `Sapphire`, `ProBot ✨` e `GS Defender` (moderação/boas-vindas/XP/logs) e vários possuem `ADMINISTRATOR`.",
    evidence: "API `/members` (12 bots) vs `/integrations` (13 integrações: `RafaDEV` aponta para `app_id: 1079030991605202977`, mesmo ID do bot `Zephyr`; `Memo` aparece apenas em `/integrations` com `app_id: 1578981765102698539`).",
    verificationNote: "Validar no Discord se `Zephyr`/`RafaDEV` é temporário (de desenvolvimento/auditoria) e se `Memo`, `ProBot ✨` e `GS Defender` possuem alguma função ativa antes de remover qualquer integração.",
    impact: "Múltiplos bots administrativos sobrepostos aumentam a superfície de risco, geram notificações duplicadas (ex.: Loritta postando alerta de msgs deletadas no `bizarre-news`) e dificultam a manutenção.",
    recommendation: "Inventariar a função exata de cada um dos 12 bots + `Memo`, remover bots inativos ou redundantes após checagem e manter `Zephyr`/`RafaDEV` apenas se houver uso contínuo.",
    visualType: "bot-map",
    visual: {
      caption: "Mapa completo dos 12 bots e 13 integrações detectadas no servidor.",
      groups: [
        {
          title: "Jogo & Comunidade",
          items: [
            { label: "Standverse (1579278486562930701)", detail: "Bot oficial do jogo · Admin", tone: "ok" },
            { label: "Ticket King & GiveawayBot", detail: "Suporte por tickets / Sorteios", tone: "ok" },
            { label: "DISBOARD.org", detail: "Divulgação pública (sem Admin)", tone: "ok" },
          ],
        },
        {
          title: "Moderação / Gestão (sobrepostos)",
          items: [
            { label: "Sapphire · Loritta · ProBot ✨ · GS Defender", detail: "Todos possuem ADMINISTRATOR via cargo ou General government bots", tone: "warning" },
            { label: "Loritta (alerta no chat)", detail: "Postou avisos de mensagens deletadas em bizarre-news e bizarre-voting", tone: "warning" },
          ],
        },
        {
          title: "Música, Desenvolvimento & Extra",
          items: [
            { label: "Jockie Music / (1) / (2)", detail: "3 instâncias, todas com ADMINISTRATOR", tone: "danger" },
            { label: "Zephyr (RafaDEV) & Memo", detail: "Zephyr/RafaDEV (Admin) | Memo listado só em /integrations", tone: "warning" },
          ],
        },
      ],
    },
    question: "Qual estratégia deseja adotar para os bots e integrações?",
    options: [
      "Auditar uso real e manter só 1-2 bots de gestão + Standverse/Ticket/Giveaway/DISBOARD",
      "Manter todos os bots ativos, apenas revisando permissões de música e ProBot/GS",
      "Revisar Zephyr/RafaDEV e Memo antes de qualquer alteração",
    ],
  },
  {
    id: "BOT-02",
    category: "bots",
    title: "Dependência de cargos do bot `Standverse` e automações de `Ticket King` / `Sapphire`",
    priority: "medio",
    finding: "O bot `Standverse` (`1579278486562930701`) possui 4 cargos associados: `Commoner`, `Civil`, `Official guards` (`MODERATE_MEMBERS`) e `Standverse` (`ADMINISTRATOR`). O `Ticket King` opera em inglês em `bizarre-tickets` e o `Sapphire` envia mensagens de boas-vindas, despedida, regras, about e boosts (com erro `**/**`).",
    evidence: "API `/members`: cargos do `Standverse` = `['Commoner', 'Official guards', 'Standverse', 'Civil']`. Respostas observadas de `Ticket King` (`1576749206926925886`) e `Sapphire` (`welcome`, `goodbye`, `boosts`, `rules`, `about-server`).",
    verificationNote: "Confirmar no Discord se o bot `Standverse` usa `Official guards` ou `Standverse` (ou permissões herdadas) para interagir nos canais de jogo antes de alterar seus cargos.",
    impact: "Misturar cargos comuns (`Commoner`, `Civil`) e de moderação humana (`Official guards`) no bot do jogo polui a hierarquia; falhas nos templates do Sapphire afetam a recepção.",
    recommendation: "Deixar o bot `Standverse` apenas com seu cargo dedicado (com as permissões estritamente necessárias nos canais de jogo), corrigir os templates do Sapphire e traduzir o painel do Ticket King.",
    visualType: "bot-map",
    visual: {
      caption: "Cargos e pontos de atuação observados dos bots principais.",
      groups: [
        {
          title: "Bot Standverse",
          items: [
            { label: "Cargos atuais (4)", detail: "Standverse (Admin), Official guards, Civil, Commoner", tone: "warning" },
            { label: "Canais de atuação observados", detail: "#commands-1 e #commands-2", tone: "ok" },
          ],
        },
        {
          title: "Automações (Ticket King & Sapphire)",
          items: [
            { label: "Ticket King", detail: "Painel funcional em inglês (5 categorias)", tone: "neutral" },
            { label: "Sapphire", detail: "Welcome inclui bots; Boosts com placeholder '**/**' quebrado", tone: "danger" },
          ],
        },
      ],
    },
    question: "Como ajustar os cargos do bot Standverse e as automações de suporte/boas-vindas?",
    options: [
      "Limpar cargos redundantes do Standverse (validando acesso) + corrigir Sapphire/Ticket King",
      "Corrigir apenas Sapphire e Ticket King sem mexer nos cargos do Standverse",
      "Revisar no Discord junto com o desenvolvedor do bot",
    ],
  },
  {
    id: "BOT-03",
    category: "bots",
    title: "Comandos do bot `Standverse`: observados vs guia e revisão de `/leaderboarder`",
    priority: "medio",
    finding: "Dos 15 comandos listados em `#『🤔』how-to-use-the-bot` (`/standpack`, `/horsepack`, `/battle`, `/horserace`, `/cash`, `/code`, `/collection`, `/inventory`, `/shop`, `/leaderboarder`, `/mission`, `/trade`, `/duel`, `/team`, `/orders`), apenas 4 fluxos foram efetivamente observados no histórico recente (`standpack`, `horsepack`, `battle` PvE, `horserace` Steel Ball Run). Os outros 11 aparecem apenas citados no guia ou em anúncios de update.",
    evidence: "Embeds observados em `#commands-1` e `#commands-2` exibem `custom_id`: `standpack:inventory`, `horsepack:inventory`, `battle:inventory`, `race:inventory`. O nome `/leaderboarder` consta no texto do guia em `1580763998192672788`.",
    verificationNote: "Como a auditoria não pôde invocar comandos `/` do bot Standverse nem ler sua árvore interna de comandos, confirmar no Discord se `/leaderboarder` é o nome real cadastrado no bot ou apenas erro de digitação no guia.",
    impact: "Se `/leaderboarder` estiver errado só no guia, usuários não encontram o comando de ranking (`/leaderboard`); além disso, os 11 comandos não observados precisam de validação visual/funcional ao vivo.",
    recommendation: "Confirmar a lista exata de comandos registrados no Discord pelo bot Standverse, corrigir o nome `/leaderboarder` se for erro de escrita e validar os fluxos de `/trade`, `/duel`, `/shop` e `/code`.",
    visualType: "bot-map",
    visual: {
      caption: "Diferenciação entre comandos comprovados no histórico vs apenas listados no guia.",
      groups: [
        {
          title: "Efetivamente observados nos embeds",
          items: [
            { label: "/standpack & /horsepack", detail: "Embed colorido, raridade, força, valor de venda, botão Inventário", tone: "ok" },
            { label: "/battle & /horserace", detail: "Duelo PvE (roll vs bot) e corrida SBR com pódio + GIF", tone: "ok" },
          ],
        },
        {
          title: "Apenas listados no guia / não observados no histórico",
          items: [
            { label: "/cash, /code, /collection, /inventory, /shop, /mission, /team", detail: "Sem resposta observada nas 60 últimas msgs de commands-1", tone: "neutral" },
            { label: "/trade, /duel, /orders", detail: "Citados como novidades da update de 12/12", tone: "neutral" },
            { label: "/leaderboarder", detail: "Grafia suspeita no guia; validar se o comando real é /leaderboard", tone: "warning" },
          ],
        },
      ],
    },
    question: "Como deseja validar e padronizar os comandos do bot Standverse?",
    options: [
      "Verificar comandos reais no Discord, corrigir guia (/leaderboard) e testar /trade e /duel",
      "Corrigir apenas o texto do guia após checagem rápida",
      "Deixar revisão de comandos para a próxima atualização do bot",
    ],
  },

  // =========================================================
  // 7. EMOJIS E STICKERS
  // =========================================================
  {
    id: "EMO-01",
    category: "emojis",
    title: "Emojis personalizados: grafia de `bizzare` e 7 nomes genéricos (`emoji_2`..`emoji_8`)",
    priority: "baixo",
    finding: "O servidor possui 8 emojis personalizados: `bizzare` (`1576765256636563467`, animado) e `emoji_2`, `emoji_3`, `emoji_4`, `emoji_5`, `emoji_6`, `emoji_7`, `emoji_8` (todos estáticos). O nome `bizzare` possui grafia divergente do inglês `bizarre` (usado em todas as categorias e canais), e os outros 7 possuem nomes genéricos numéricos.",
    evidence: "API `/emojis` retornou exatamente 8 itens (`available: True`, `managed: False`): `bizzare` (animated) e `emoji_2`..`emoji_8`. Nota: as imagens dos emojis não foram baixadas nem avaliadas visualmente nesta auditoria.",
    impact: "Nomes como `emoji_2` dificultam que equipe e membros encontrem e usem os emojis pelo seletor `:nome:`, e `bizzare` inconsistente atrapalha o padrão `bizarre`.",
    recommendation: "Inspecionar visualmente os 8 emojis no Discord e renomeá-los de forma descritiva (avaliando corrigir `:bizzare:` para `:bizarre:` apenas após verificar mensagens antigas que já usam o ID).",
    visualType: "asset-inventory",
    visual: {
      caption: "Inventário completo dos 8 emojis registrados na API (sem avaliação visual das imagens).",
      groups: [
        {
          title: "Emojis encontrados (8 de 250 slots Boost Nv.3)",
          items: [
            { label: ":bizzare: (animado)", detail: "ID 1576765256636563467 · grafia diferente de 'bizarre'", tone: "warning" },
            { label: ":emoji_2: · :emoji_3: · :emoji_4:", detail: "Usados nos comunicados de #bizarre-news", tone: "neutral" },
            { label: ":emoji_5: · :emoji_6: · :emoji_7: · :emoji_8:", detail: "Nomes genéricos automáticos", tone: "neutral" },
          ],
        },
      ],
    },
    question: "Deseja padronizar os nomes dos emojis personalizados?",
    options: [
      "Renomear emoji_2..emoji_8 para nomes descritivos e avaliar :bizzare: -> :bizarre:",
      "Renomear apenas emoji_2..emoji_8 mantendo :bizzare: nas mensagens antigas",
      "Manter nomes atuais",
    ],
  },
  {
    id: "EMO-02",
    category: "emojis",
    title: "21 Stickers personalizados: grafia, espaço extra e revisão do sticker `Patrick autista`",
    priority: "medio",
    finding: "Foram identificados 21 stickers personalizados: `Larp`, `Larper`, `Membro foda`, `Clipando`, `Gritei`, `Sabidooo`, `Bem ligado`, `Uau`, `Iai`, `Haha`, `Kkkkk`, `Uoau`, `Lágrimas `, `Rindo`, `Euriomuiro`, `MT feliz`, `gatito feliz`, `Patrick autista`, `intankavel o bostil`, `louco` e `música fire`. Há possíveis erros de escrita (`Uoau`, `Euriomuiro`), espaço final em `Lágrimas ` e mistura de memes genéricos em um servidor temático de JoJo.",
    evidence: "API `/stickers`: 21 itens (`format_type: 1`, `available: True`). A auditoria não teve acesso visual às imagens dos stickers; os apontamentos referem-se exclusivamente aos nomes e adequação textual.",
    impact: "O nome `Patrick autista` pode gerar desconforto ou parecer ofensivo/inadequado para parceiros maiores e novos membros (sem presumir intenção), enquanto erros de digitação e memes genéricos destoam da identidade Standverse.",
    recommendation: "Inspecionar as imagens dos 21 stickers no servidor, corrigir nomes (`Lágrimas`, `Euriomuiro`, `Uoau`), padronizar capitalização e avaliar a remoção ou renomeação do sticker `Patrick autista`.",
    visualType: "asset-inventory",
    visual: {
      caption: "Inventário completo dos 21 stickers registrados (nomes exatos da API).",
      groups: [
        {
          title: "Com desvios de escrita / formatação",
          items: [
            { label: "'Lágrimas ' (espaço no final)", detail: "ID 1580355833949069402", tone: "warning" },
            { label: "'Uoau' · 'Euriomuiro'", detail: "Possíveis erros de digitação", tone: "warning" },
            { label: "'Patrick autista'", detail: "Avaliar adequação ao ambiente da comunidade e parceiros", tone: "danger" },
          ],
        },
        {
          title: "Demais stickers (memes e expressões)",
          items: [
            { label: "Larp · Larper · Membro foda · Clipando · Gritei · Sabidooo · Bem ligado · Uau · Iai · Haha · Kkkkk · Rindo · MT feliz · gatito feliz · intankavel o bostil · louco · música fire", detail: "17 stickers com mistura de maiúsculas/minúsculas e gírias", tone: "neutral" },
          ],
        },
      ],
    },
    question: "Como deseja tratar o pacote de 21 stickers?",
    options: [
      "Remover/substituir 'Patrick autista' + corrigir nomes (Lágrimas, Uoau, Euriomuiro)",
      "Revisar visualmente todos no Discord antes de remover ou renomear",
      "Criar coleção temática de JoJo/SBR mantendo apenas os melhores memes",
    ],
  },
];
