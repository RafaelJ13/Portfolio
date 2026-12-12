export const PROJECTS = [
  {
    slug: 'nivora',
    name: 'Nivora',
    descKey: 'nivora',
    tags: ['PHP', 'CodeIgniter', 'MySQL'],
    url: 'https://github.com/RafaelJ13/Nivora',
    shot: '/shots/nivora-dark.png',
    shotLight: '/shots/nivora-light.png',
    shotAlt: 'Nivora — dashboard financeiro com saldo e fluxo de caixa',
    accent: '#34d399',
    meta: {
      en: 'Nivora case study — personal finance app in PHP/CodeIgniter 4 with integer-cents money handling, owner-scoped queries and a public self-audit.',
      pt: 'Case study do Nivora — app de finanças pessoais em PHP/CodeIgniter 4, dinheiro em cêntimos inteiros, queries limitadas ao dono e uma auditoria pública ao próprio código.',
    },
    sections: {
      en: [
        ['The problem', 'I wanted a personal finance app where the numbers are always right: balances per account, transfers between accounts, and a dashboard I could trust at a glance.'],
        ['Decisions', 'Money is stored as integer cents, never floats — no rounding drift. Every query is scoped to the owner, so one user can never see another\u2019s data. Built with PHP/CodeIgniter 4 and MySQL, the same stack I use professionally.'],
        ['The audit', 'I ran a full audit on my own code and published the findings as issues in the repository: dashboard balances computed from only the last transactions, per-account balances ignoring transfers, a mass-assignment hole on updates, and zero application tests. I am fixing them one by one, each fix with tests — the issue tracker is the study plan.'],
        ['Status', 'In active development; the audit issues are public in the repo.'],
      ],
      pt: [
        ['O problema', 'Queria uma app de finanças pessoais onde os números estivessem sempre certos: saldos por conta, transferências entre contas e um dashboard em que pudesse confiar num relance.'],
        ['Decisões', 'O dinheiro é guardado em cêntimos inteiros, nunca em floats — sem desvios de arredondamento. Todas as queries são limitadas ao dono, para um utilizador nunca ver dados de outro. Construído em PHP/CodeIgniter 4 e MySQL, a mesma stack que uso profissionalmente.'],
        ['A auditoria', 'Fiz uma auditoria completa ao meu próprio código e publiquei os achados como issues no repositório: saldos do dashboard calculados só a partir das últimas transações, saldos por conta a ignorar transferências, uma falha de mass assignment nos updates e zero testes da aplicação. Estou a corrigi-los um a um, cada correção com testes — o tracker de issues é o plano de estudo.'],
        ['Estado', 'Em desenvolvimento ativo; as issues da auditoria estão públicas no repositório.'],
      ],
    },
  },
  {
    slug: 'shortify',
    name: 'Shortify',
    descKey: 'shortify',
    tags: ['Java', 'Spring Boot', 'REST API', 'Maven'],
    url: 'https://github.com/RafaelJ13/Shortify',
    shot: '/shots/shortify-dark.png',
    shotLight: '/shots/shortify-light.png',
    shotAlt: 'Shortify API — Swagger UI a encurtar um URL',
    accent: '#fb923c',
    meta: {
      en: 'Shortify case study — Spring Boot REST API for short links with layered architecture, DTO validation and Swagger/OpenAPI documentation.',
      pt: 'Case study do Shortify — API REST Spring Boot para links curtos, arquitetura em camadas, validação de DTOs e documentação Swagger/OpenAPI.',
    },
    sections: {
      en: [
        ['The problem', 'A URL shortener is small enough to build in a weekend and deep enough to practise real backend design: persistence, validation, error handling and a clean API contract.'],
        ['Decisions', 'Spring Boot with a layered architecture (controller \u2192 service \u2192 repository), a relational database for the links, DTO validation on every request, and Swagger/OpenAPI so the API documents itself. Short codes are generated server-side and resolved with a redirect.'],
        ['Status', 'Complete and documented; the Swagger UI is the screenshot above.'],
      ],
      pt: [
        ['O problema', 'Um encurtador de URLs é pequeno o suficiente para construir num fim de semana e profundo o suficiente para praticar desenho de backend a sério: persistência, validação, tratamento de erros e um contrato de API limpo.'],
        ['Decisões', 'Spring Boot com arquitetura em camadas (controller \u2192 service \u2192 repository), base de dados relacional para os links, validação de DTOs em todos os pedidos e Swagger/OpenAPI para a API se documentar a si própria. Os códigos curtos são gerados no servidor e resolvidos com um redirect.'],
        ['Estado', 'Completo e documentado; a interface Swagger é a imagem acima.'],
      ],
    },
  },
  {
    slug: 'github-migrator',
    name: 'GitHub Migrator',
    descKey: 'migrator',
    tags: ['Java', 'Maven', 'GitHub API'],
    url: 'https://github.com/RafaelJ13/github-migrator',
    shot: '/shots/migrator-dark.png',
    shotLight: '/shots/migrator-light.png',
    shotAlt: 'GitHub Migrator — terminal a migrar repositórios entre contas',
    accent: '#60a5fa',
    meta: {
      en: 'GitHub Migrator case study — Java CLI that migrates repositories between GitHub accounts through the API: clone, recreate and push.',
      pt: 'Case study do GitHub Migrator — CLI em Java que migra repositórios entre contas GitHub através da API: clona, recria e faz push.',
    },
    sections: {
      en: [
        ['The problem', 'I needed to move my own projects between GitHub accounts and doing it by hand — create repo, clone, push, repeat — was slow and error-prone.'],
        ['Decisions', 'A Java CLI that talks to the GitHub API: it lists the source account\u2019s repositories, creates the destination repositories (public or private), clones and pushes the content. Interactive prompts keep the flow explicit: token, accounts, visibility.'],
        ['Status', 'Working tool I used for my own migration.'],
      ],
      pt: [
        ['O problema', 'Precisava de mover os meus projetos entre contas GitHub e fazê-lo à mão — criar repositório, clonar, push, repetir — era lento e propenso a erros.'],
        ['Decisões', 'Uma CLI em Java que fala com a API do GitHub: lista os repositórios da conta de origem, cria os de destino (públicos ou privados), clona e faz push do conteúdo. Prompts interativos mantêm o fluxo explícito: token, contas, visibilidade.'],
        ['Estado', 'Ferramenta funcional, usada na minha própria migração.'],
      ],
    },
  },
  {
    slug: 'pro-galaxy-bot',
    name: 'Pro Galaxy Bot',
    descKey: 'galaxy',
    tags: ['Node.js', 'Discord.js', 'MongoDB'],
    url: 'https://github.com/RafaelJ13/pro-galaxy-bot',
    shot: '/shots/galaxy-dark.png',
    shotLight: '/shots/galaxy-light.png',
    shotAlt: 'Pro Galaxy Bot — ticket de suporte privado no Discord',
    accent: '#a78bfa',
    meta: {
      en: 'Pro Galaxy Bot case study — Discord support-ticket bot for a community of about 500 members, private ticket channels and state in MongoDB.',
      pt: 'Case study do Pro Galaxy Bot — bot de tickets de suporte para Discord, comunidade de cerca de 500 membros, canais privados por ticket e estado em MongoDB.',
    },
    sections: {
      en: [
        ['The problem', 'In 2020 I ran a Discord community of about 500 members and support requests were chaos in public channels. I needed private, structured tickets.'],
        ['Decisions', 'A Discord.js bot with prefix commands: !ticket creates a private category with a text and a voice channel per user, state kept in MongoDB so a restart doesn\u2019t lose open tickets; !close is admin-only and deletes the whole ticket. Duplicate tickets are rejected with a clear reply.'],
        ['Status', 'My first product with real users (2020–2021). The image above recreates the ticket flow from the bot\u2019s code.'],
      ],
      pt: [
        ['O problema', 'Em 2020 geria uma comunidade Discord de cerca de 500 membros e os pedidos de suporte eram um caos nos canais públicos. Precisava de tickets privados e estruturados.'],
        ['Decisões', 'Um bot em Discord.js com comandos por prefixo: !ticket cria uma categoria privada com um canal de texto e um de voz por utilizador, com o estado em MongoDB para um reinício não perder tickets abertos; !close é só para administradores e apaga o ticket inteiro. Tickets duplicados são recusados com uma resposta clara.'],
        ['Estado', 'O meu primeiro produto com utilizadores reais (2020–2021). A imagem acima recria o fluxo de ticket a partir do código do bot.'],
      ],
    },
  },
]

export const projectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug)
