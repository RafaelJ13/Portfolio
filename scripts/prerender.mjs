import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'
import { PROJECTS } from '../src/data/projects.js'

const template = readFileSync('dist/index.html', 'utf-8')
const SITE = 'https://www.rafaelj13.pt'

function localize(html, lang, { title, description, path }) {
  const enPath = path.replace(/^\/pt(?=\/|$)/, '') || '/'
  const ptPath = '/pt' + (enPath === '/' ? '/' : enPath)
  html = html
    .replace('<title>Rafael Januário — Junior Software Developer</title>', `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`)
    .replace('<link rel="canonical" href="https://www.rafaelj13.pt/" />', `<link rel="canonical" href="${SITE}${path}" />`)
    .replace('<link rel="alternate" hreflang="en" href="https://www.rafaelj13.pt/" />', `<link rel="alternate" hreflang="en" href="${SITE}${enPath}" />`)
    .replace('<link rel="alternate" hreflang="pt" href="https://www.rafaelj13.pt/pt/" />', `<link rel="alternate" hreflang="pt" href="${SITE}${ptPath}" />`)
    .replace('<link rel="alternate" hreflang="x-default" href="https://www.rafaelj13.pt/" />', `<link rel="alternate" hreflang="x-default" href="${SITE}${enPath}" />`)
    .replace('<meta property="og:url" content="https://www.rafaelj13.pt/" />', `<meta property="og:url" content="${SITE}${path}" />`)
  if (lang === 'pt') {
    html = html
      .replace('<html lang="en">', '<html lang="pt">')
      .replace('<meta property="og:locale" content="en_PT" />', '<meta property="og:locale" content="pt_PT" />')
      .replace('<meta property="og:locale:alternate" content="pt_PT" />', '<meta property="og:locale:alternate" content="en_PT" />')
  }
  return html
}

function page(lang, path, meta) {
  const appHtml = render(lang, path)
  const html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  return localize(html, lang, { ...meta, path })
}

const HOME = {
  en: { title: 'Rafael Januário — Junior Software Developer', description: 'Junior software developer in Castelo Branco, Portugal. Production e-commerce work in PHP, Java/Spring Boot and TypeScript, plus native Android (Kotlin) and iOS (Swift). BSc in Computer Engineering in progress.' },
  pt: { title: 'Rafael Januário — Programador de Software Júnior', description: 'Programador de software júnior em Castelo Branco, Portugal. E-commerce em produção em PHP, Java/Spring Boot e TypeScript, e mobile nativo Android (Kotlin) e iOS (Swift). Licenciatura em Engenharia Informática em curso.' },
}

writeFileSync('dist/index.html', page('en', '/', HOME.en))
mkdirSync('dist/pt', { recursive: true })
writeFileSync('dist/pt/index.html', page('pt', '/pt/', HOME.pt))

for (const p of PROJECTS) {
  for (const lang of ['en', 'pt']) {
    const path = `${lang === 'pt' ? '/pt' : ''}/projects/${p.slug}`
    const dir = `dist${path}`
    mkdirSync(dir, { recursive: true })
    writeFileSync(`${dir}/index.html`, page(lang, path, {
      title: `${p.name} — Rafael Januário`,
      description: p.meta[lang],
    }))
  }
}
console.log('Prerendered EN + PT home and', PROJECTS.length, 'project pages x2')
