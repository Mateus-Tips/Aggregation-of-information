// Gera Painel/index.html: cards do ME Pro (mepro.json) + MRs abertos no GitLab (glab, ao vivo).
// Uso: node Painel/gerar.mjs
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const dir = new URL('.', import.meta.url)
const glab = (path) =>
  JSON.parse(execFileSync('glab', ['api', '--hostname', 'gitlab.miisy.me', path], { encoding: 'utf8' }))
const ticketDe = (s) => (s.match(/\b(?:PD|PF|CP|PI|TASK)-\d+/) || [])[0]

const { atualizado, cards } = JSON.parse(readFileSync(new URL('mepro.json', dir), 'utf8'))
const meta = Object.fromEntries(cards.map(([key, status, titulo]) => [key, { key, status, titulo }]))

const COLUNAS = ['Backlog', 'Subi (Draft)', 'Pendente review', 'Pendente merge', 'Pendente teste']
const COR = ['#78716c', '#a855f7', '#f59e0b', '#3b82f6', '#22c55e']
const BACKLOG = ['Backlog', 'Tarefas pendentes', 'Selected for Development', 'Refinement', 'In Development']
// Preparação para QA em diante já saiu da minha mão: não aparece.
const SAIU = ['Preparação para QA', 'Preparação para STG', 'Preparation For Production']
const col = Object.fromEntries(COLUNAS.map((c) => [c, []]))
const comMr = new Set()

for (const mr of glab('merge_requests?scope=created_by_me&state=opened&per_page=100')) {
  const aprov = glab(`projects/${mr.project_id}/merge_requests/${mr.iid}/approvals`).approved_by.length
  const key = ticketDe(mr.title)
  if (key) comMr.add(key)
  const c = mr.draft ? 'Subi (Draft)' : aprov >= 2 ? 'Pendente merge' : 'Pendente review'
  col[c].push({
    key: key || mr.references.full,
    titulo: meta[key]?.titulo || mr.title,
    sub: `${aprov} aprov. · ${mr.references.full}`,
    url: mr.web_url,
  })
}

for (const card of Object.values(meta)) {
  if (comMr.has(card.key) || SAIU.includes(card.status)) continue
  const c = BACKLOG.includes(card.status) ? 'Backlog' : 'Pendente teste'
  col[c].push({ ...card, sub: card.status, url: `https://me.pro.mercadoe.rocks/${card.key.toLowerCase()}` })
}

const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`)
const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Painel</title><style>
:root{--bg:#f5f5f4;--col:#e7e5e4;--card:#fff;--tx:#1c1917;--mut:#78716c;--ac:#2563eb}
@media (prefers-color-scheme:dark){:root{--bg:#1c1917;--col:#292524;--card:#44403c;--tx:#f5f5f4;--mut:#a8a29e;--ac:#60a5fa}}
body{margin:0;padding:16px;background:var(--bg);color:var(--tx);font:14px system-ui,sans-serif}
header{display:flex;gap:16px;align-items:baseline;flex-wrap:wrap}h1{font-size:18px;margin:0 0 12px}
small{color:var(--mut)}input{padding:6px 10px;border-radius:6px;border:1px solid var(--mut);background:var(--card);color:var(--tx)}
main{display:grid;grid-template-columns:repeat(5,minmax(220px,1fr));gap:12px;overflow-x:auto}
section{background:var(--col);border-radius:8px;padding:8px;border-top:4px solid var(--c)}h2{font-size:13px;margin:4px 4px 8px;text-transform:uppercase;color:var(--c)}
a{display:block;background:var(--card);border-left:4px solid var(--c);border-radius:6px;padding:8px;margin-bottom:6px;color:inherit;text-decoration:none}
a:hover{outline:2px solid var(--c)}span{display:block;font-weight:600;overflow-wrap:anywhere}small{display:block}i{display:block;margin-top:4px;font:10px monospace;color:var(--mut);opacity:.7}
</style><header><h1>Painel</h1><input id="q" placeholder="filtrar" oninput="f(this.value)">
<small>MRs: ${new Date().toLocaleString('pt-BR')} · ME Pro: ${esc(atualizado)}</small></header><main>
${COLUNAS.map((c, n) => `<section style="--c:${COR[n]}"><h2>${esc(c)} (${col[c].length})</h2>${col[c]
  .map((i) => `<a href="${esc(i.url)}" target="_blank"><span>${esc(i.titulo)}</span><small>${esc(i.sub)}</small><i>${esc(i.key)}</i></a>`)
  .join('')}</section>`).join('')}
</main><script>function f(q){q=q.toLowerCase();document.querySelectorAll('main a').forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(q))}</script></html>`

writeFileSync(new URL('index.html', dir), html)
console.log(COLUNAS.map((c) => `${c}: ${col[c].length}`).join(' | '))
