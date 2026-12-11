import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf-8')

function page(lang) {
  const appHtml = render(lang)
  let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  if (lang === 'pt') {
    html = html
      .replace('<html lang="en">', '<html lang="pt">')
      .replace('<title>Rafael Januário — Junior Software Developer</title>', '<title>Rafael Januário — Programador de Software Júnior</title>')
      .replace('content="Junior software developer in Castelo Branco, Portugal. Production e-commerce work in PHP, Java/Spring Boot and TypeScript, plus native Android (Kotlin) and iOS (Swift). BSc in Computer Engineering in progress."', 'content="Programador de software júnior em Castelo Branco, Portugal. E-commerce em produção em PHP, Java/Spring Boot e TypeScript, e mobile nativo Android (Kotlin) e iOS (Swift). Licenciatura em Engenharia Informática em curso."')
      .replace('content="Junior software developer in Castelo Branco. Production e-commerce, integrations and APIs, native mobile. Java/Spring Boot, PHP, TypeScript, Kotlin, Swift."', 'content="Programador de software júnior em Castelo Branco. E-commerce em produção, integrações e APIs, mobile nativo. Java/Spring Boot, PHP, TypeScript, Kotlin, Swift."')
      .replace('<link rel="canonical" href="https://www.rafaelj13.pt/" />', '<link rel="canonical" href="https://www.rafaelj13.pt/pt/" />')
      .replace('<meta property="og:url" content="https://www.rafaelj13.pt/" />', '<meta property="og:url" content="https://www.rafaelj13.pt/pt/" />')
      .replace('<meta property="og:locale" content="en_PT" />', '<meta property="og:locale" content="pt_PT" />')
      .replace('<meta property="og:locale:alternate" content="pt_PT" />', '<meta property="og:locale:alternate" content="en_PT" />')
  }
  return html
}

writeFileSync('dist/index.html', page('en'))
mkdirSync('dist/pt', { recursive: true })
writeFileSync('dist/pt/index.html', page('pt'))
console.log('Prerendered EN + PT')
