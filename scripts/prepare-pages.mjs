/*
  Script de pós-build do Cogito: prepara a pasta `dist/` para o GitHub Pages
  sem alterar a configuração de build usada no preview do Skip.

  O que faz:
  1. Reescreve, no `dist/index.html` e no `dist/404.html`, as referências de
     assets e metadados que apontam para a raiz ("/assets/...", "/og-image.png")
     para caminhos relativos ("./assets/...", "./og-image.png"), de modo que o
     build funcione tanto na raiz do preview do Skip quanto no subcaminho
     /cogito-mockups-k9w2c8b2t/ do GitHub Pages.
  2. Cria o `dist/404.html` (cópia do index.html processado), que é o fallback
     padrão do GitHub Pages para rotas client-side: o react-router resolve a
     URL preservada e renderiza a rota interna (/sales, /finance etc.).
  3. Garante o public/_redirects fora da pasta publicada (é específico do
     Netlify/Cloudflare e desnecessário no Pages).

  Sem dependências externas — apenas Node.js puro (fs).
*/
import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve(process.cwd(), 'dist')
const indexPath = path.join(dist, 'index.html')

if (!fs.existsSync(indexPath)) {
  console.error('[postbuild] dist/index.html não encontrado — rode "vite build" antes.')
  process.exit(1)
}

// Publica o index já reescrito como 404.html antes de qualquer alteração.
const indexHtml = fs.readFileSync(indexPath, 'utf8')
fs.writeFileSync(path.join(dist, '404.html'), indexHtml)

// "/caminho" no início de um valor de atributo -> "./caminho" (relativo).
// Não toca em URLs absolutas (https://...), âncoras (#) nem caminhos de dados.
const rootRef = /(\s(?:src|href|content|poster)=")\/([^/][^"]*)(")/g
const rewritten = indexHtml.replace(rootRef, '$1./$2$3')

fs.writeFileSync(indexPath, rewritten)

// Remove o _redirects (regra específica de outros hosts, não usada no Pages).
const redirectsPath = path.join(dist, '_redirects')
if (fs.existsSync(redirectsPath)) fs.unlinkSync(redirectsPath)

console.log(
  '[postbuild] dist/404.html criado; referências de assets em index.html reescritas para caminhos relativos.',
)
