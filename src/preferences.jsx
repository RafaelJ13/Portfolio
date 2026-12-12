import { createContext, useContext, useEffect, useState } from 'react'

const PreferencesContext = createContext(null)

export const translations = {
  en: {
    nav: { home: 'Home', about: 'About', stack: 'Stack', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    roles: ['Junior Software Developer', 'Backend Developer', 'Mobile Developer'],
    heroSubtitle: {
      a: 'Junior software developer in Castelo Branco. I work on a production e-commerce platform in ',
      b: ', build backends with ',
      c: ' and ',
      d: ', and ship native apps in ',
      e: ' and ',
      f: '.',
    },
    aboutLabel: 'About',
    aboutTitle: 'Junior Software Developer',
    aboutText: 'I started programming in 2020, when a Discord support bot I built ended up serving a community of about 500 people. Since then I finished a CTeSP in information systems at IPCB, interned at Rcoders building Paga.pt (frontend features, PHP services and GitHub Actions pipelines), and now work as a junior developer at Shopkit, a Portuguese SaaS e-commerce platform used by thousands of online stores: PHP backends, webhook integrations, product feeds and the merchant mobile apps. I am finishing a BSc in Computer Engineering at ESTCB in parallel.',
    stats: ['Years coding', 'Community members served', 'Native platforms in production', 'Based in Portugal'],
    stackLabel: 'Tech Stack',
    categories: { languages: 'Languages', frameworks: 'Frameworks & Libraries', mobile: 'Mobile', databases: 'Databases', tools: 'Tools & DevOps', concepts: 'Concepts & Practices' },
    projectsLabel: 'Projects',
    viewCode: 'View code',
    seeAllProjects: 'See all projects on GitHub',
    months: {},
    projectDesc: {
      nivora: 'Personal finance app where money is stored as integer cents (never floats) and every query is scoped to the owner. A full audit found balance-calculation and mass-assignment issues; I am fixing them one by one as a study project.',
      shortify: 'Spring Boot REST API that creates and resolves short links over a relational database. Built to practise layered architecture, validation and error handling in Java.',
      migrator: 'Java CLI that migrates repositories between GitHub accounts through the GitHub API: clone, recreate and push, for public and private repos. Written when I needed to move my own projects without doing it by hand.',
      galaxy: 'Discord support-ticket bot used by a community of about 500 members in 2020-2021, my first product with real users. Private text/voice ticket channels, admin close-and-cleanup flow, state in MongoDB.',
    },
    experienceLabel: 'Experience',
    present: 'Present',
    exp: {
      shopkitRole: 'Junior Software Developer',
      shopkitDesc: 'Shopkit is a Portuguese SaaS platform that lets small and medium businesses create and run online stores, with local payments, shipping and invoicing built in. My work so far: a middleware connecting the platform to external invoicing software so merchants can issue invoices from their store, fixes and improvements to the Twig storefront templates, new features for the native merchant apps (Kotlin on Android, Swift on iOS), and testing across mobile, web, frontend and backend.',
      bscRole: 'BSc — Computer Engineering',
      bscDesc: 'EQF Level 6 degree covering software engineering, algorithms, computer architecture, networks, and systems development.',
      rcodersRole: 'Intern — Software Developer',
      rcodersDesc: 'Internship on Paga.pt, a digital payments platform: responsive frontend features, PHP backend work including transactional email, and GitHub Actions pipelines that automated deployments.',
      ctespRole: 'CTeSP — Information Systems Technologies and Programming',
      ctespDesc: 'EQF Level 5 qualification covering software engineering, OOP, relational databases, web development, and systems design.',
    },
    contactLabel: 'Contact',
    contactTitle: "Let's talk.",
    contactText: 'Email is the fastest way to reach me — I read everything.',
    formName: 'Your name',
    formEmail: 'Your email',
    formMessage: 'Your message',
    formSend: 'Send message',
    formSending: 'Sending…',
    formSent: 'Message sent — thanks! I reply by email.',
    formError: 'Something failed. Email me directly instead.',
    formOr: 'or reach me directly',
    skipToContent: 'Skip to content',
    consentText: 'This site uses Google Analytics cookies to understand visits. OK with that?',
    consentAccept: 'Accept',
    consentDecline: 'Decline',
    caseStudy: 'Case study',
    backToProjects: 'Back to projects',
    viewOnGitHub: 'View on GitHub',
    nextProject: 'Next project',
    footer: '',
    aria: { menu: 'Menu', closeMenu: 'Close menu', toggleLang: 'Toggle language', toggleTheme: 'Toggle light mode', backTop: 'Back to top', hero: 'Rafael Januário — Junior Software Developer', about: 'About Rafael Januário', stack: 'Tech Stack of Rafael Januário', projects: 'Projects by Rafael Januário', experience: 'Experience and Education of Rafael Januário', contact: 'Contact Rafael Januário' },
    tagNames: {},
    companies: {},
  },
  pt: {
    nav: { home: 'Início', about: 'Sobre', stack: 'Stack', projects: 'Projetos', experience: 'Experiência', contact: 'Contacto' },
    roles: ['Programador de Software Júnior', 'Programador Backend', 'Programador Mobile'],
    heroSubtitle: {
      a: 'Programador de software júnior em Castelo Branco. Trabalho numa plataforma de e-commerce em produção em ',
      b: ', construo backends com ',
      c: ' e ',
      d: ', e desenvolvo apps nativas em ',
      e: ' e ',
      f: '.',
    },
    aboutLabel: 'Sobre',
    aboutTitle: 'Programador de Software Júnior',
    aboutText: 'Comecei a programar em 2020, quando um bot de suporte para Discord que construí acabou a servir uma comunidade de cerca de 500 pessoas. Desde então concluí um CTeSP em sistemas de informação no IPCB, estagiei na Rcoders a construir o Paga.pt (funcionalidades frontend, serviços PHP e pipelines GitHub Actions) e trabalho agora como programador júnior na Shopkit, uma plataforma SaaS portuguesa de e-commerce usada por milhares de lojas online: backends PHP, integrações por webhooks, feeds de produtos e as apps mobile dos lojistas. Em paralelo, estou a concluir a licenciatura em Engenharia Informática na ESTCB.',
    stats: ['Anos a programar', 'Membros da comunidade servidos', 'Plataformas nativas em produção', 'Baseado em Portugal'],
    stackLabel: 'Stack Técnica',
    categories: { languages: 'Linguagens', frameworks: 'Frameworks e Bibliotecas', mobile: 'Mobile', databases: 'Bases de Dados', tools: 'Ferramentas e DevOps', concepts: 'Conceitos e Práticas' },
    projectsLabel: 'Projetos',
    viewCode: 'Ver código',
    seeAllProjects: 'Ver todos os projetos no GitHub',
    months: { Jan: 'Jan', Feb: 'Fev', Mar: 'Mar', Apr: 'Abr', May: 'Mai', Jun: 'Jun', Jul: 'Jul', Aug: 'Ago', Sep: 'Set', Oct: 'Out', Nov: 'Nov', Dec: 'Dez' },
    projectDesc: {
      nivora: 'App de finanças pessoais onde o dinheiro é guardado em cêntimos inteiros (nunca floats) e cada consulta é limitada ao dono dos dados. Uma auditoria completa encontrou problemas de cálculo de saldos e mass assignment; estou a corrigi-los um a um como projeto de estudo.',
      shortify: 'API REST em Spring Boot que cria e resolve links curtos sobre uma base de dados relacional. Construída para praticar arquitetura em camadas, validação e tratamento de erros em Java.',
      migrator: 'CLI em Java que migra repositórios entre contas GitHub através da API do GitHub: clone, recriação e push, para repos públicos e privados. Escrita quando precisei de mover os meus projetos sem o fazer à mão.',
      galaxy: 'Bot de tickets de suporte para Discord usado por uma comunidade de cerca de 500 membros em 2020-2021, o meu primeiro produto com utilizadores reais. Canais privados de texto/voz por ticket, fluxo de fecho e limpeza para administradores, estado em MongoDB.',
    },
    experienceLabel: 'Experiência',
    present: 'Presente',
    exp: {
      shopkitRole: 'Programador de Software Júnior',
      shopkitDesc: 'A Shopkit é uma plataforma SaaS portuguesa que permite a pequenas e médias empresas criar e gerir lojas online, com pagamentos locais, expedições e faturação integrados. O meu trabalho até agora: um middleware que liga a plataforma a software de faturação externo para os lojistas emitirem faturas a partir da loja, correções e melhorias nos templates Twig das lojas, novas funcionalidades nas apps nativas dos lojistas (Kotlin em Android, Swift em iOS) e testes em mobile, web, frontend e backend.',
      bscRole: 'Licenciatura — Engenharia Informática',
      bscDesc: 'Licenciatura de nível 6 do QEQ, com engenharia de software, algoritmos, arquitetura de computadores, redes e desenvolvimento de sistemas.',
      rcodersRole: 'Estagiário — Programador de Software',
      rcodersDesc: 'Estágio no Paga.pt, uma plataforma de pagamentos digitais: funcionalidades frontend responsivas, trabalho de backend em PHP incluindo email transacional, e pipelines GitHub Actions que automatizaram os deployments.',
      ctespRole: 'CTeSP — Tecnologias e Programação de Sistemas de Informação',
      ctespDesc: 'Qualificação de nível 5 do QEQ, com engenharia de software, POO, bases de dados relacionais, desenvolvimento web e desenho de sistemas.',
    },
    contactLabel: 'Contacto',
    contactTitle: 'Vamos conversar.',
    contactText: 'O email é a forma mais rápida de me contactares — leio tudo.',
    formName: 'O teu nome',
    formEmail: 'O teu email',
    formMessage: 'A tua mensagem',
    formSend: 'Enviar mensagem',
    formSending: 'A enviar…',
    formSent: 'Mensagem enviada — obrigado! Respondo por email.',
    formError: 'Algo falhou. Envia-me email diretamente.',
    formOr: 'ou fala comigo diretamente',
    skipToContent: 'Saltar para o conteúdo',
    consentText: 'Este site usa cookies do Google Analytics para perceber as visitas. Pode ser?',
    consentAccept: 'Aceitar',
    consentDecline: 'Recusar',
    caseStudy: 'Case study',
    backToProjects: 'Voltar aos projetos',
    viewOnGitHub: 'Ver no GitHub',
    nextProject: 'Projeto seguinte',
    footer: '',
    aria: { menu: 'Menu', closeMenu: 'Fechar menu', toggleLang: 'Alternar idioma', toggleTheme: 'Alternar modo claro', backTop: 'Voltar ao topo', hero: 'Rafael Januário — Programador de Software Júnior', about: 'Sobre Rafael Januário', stack: 'Stack Técnica de Rafael Januário', projects: 'Projetos de Rafael Januário', experience: 'Experiência e Formação de Rafael Januário', contact: 'Contacto de Rafael Januário' },
    tagNames: { Testing: 'Testes', Algorithms: 'Algoritmos', Networks: 'Redes', Systems: 'Sistemas', 'Design Patterns': 'Padrões de Desenho' },
    companies: { 'Polytechnic Institute of Castelo Branco — ESTCB': 'Instituto Politécnico de Castelo Branco — ESTCB' },
  },
}

export function PreferencesProvider({ children, initialLang }) {
  const [lang, setLangState] = useState(() => {
    if (initialLang === 'pt' || initialLang === 'en') return initialLang
    if (typeof window !== 'undefined' && window.location.pathname.startsWith('/pt')) return 'pt'
    return 'en'
  })
  const setLang = (next) => {
    setLangState(next)
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.replace(/^\/pt(?=\/|$)/, '') || '/'
      const base = next === 'pt' ? '/pt' + (path === '/' ? '/' : path) : path
      window.history.replaceState(null, '', base + window.location.hash)
    }
  }
  const [theme, setTheme] = useState(() => (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'))

  useEffect(() => {
    const savedTheme = localStorage.getItem('site-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt' : 'en'
    document.title = lang === 'pt' ? 'Rafael Januário — Programador de Software Júnior' : 'Rafael Januário — Junior Software Developer'
    localStorage.setItem('site-lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('site-theme', theme)
  }, [theme])

  const t = translations[lang]
  return (
    <PreferencesContext.Provider value={{ lang, setLang, theme, setTheme, t }}>
      {children}
    </PreferencesContext.Provider>
  )
}

export function usePreferences() {
  return useContext(PreferencesContext)
}
