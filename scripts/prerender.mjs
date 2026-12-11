import { readFileSync, writeFileSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf-8')
const appHtml = render()
const html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
writeFileSync('dist/index.html', html)
console.log('Prerendered', appHtml.length, 'chars into dist/index.html')
