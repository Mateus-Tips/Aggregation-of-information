// Gera Painel/index.html: cards do ME Pro (mepro.json) + MRs abertos no GitLab (glab, ao vivo).
// Uso: node Painel/gerar.mjs
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const dir = new URL('.', import.meta.url)
const glab = (path) =>
  JSON.parse(execFileSync('glab', ['api', '--hostname', 'gitlab.miisy.me', path], { encoding: 'utf8' }))
const ticketDe = (s) => (s.match(/\b(?:PD|PF|CP|PI|TASK)-\d+/) || [])[0]

const { atualizado, cards } = JSON.parse(readFileSync(new URL('mepro.json', dir), 'utf8'))
// Lembretes soltos (não são card): editar afazer.json e rodar de novo. Feito = apagar a linha.
const afazer = JSON.parse(readFileSync(new URL('afazer.json', dir), 'utf8'))
const meta = Object.fromEntries(cards.map(([key, status, titulo, criado]) => [key, { key, status, titulo, criado }]))

const ETAPAS = [
  { nome: 'Backlog', cor: 'backlog', vazio: 'Nada parado no backlog.' },
  { nome: 'Subi (draft)', cor: 'draft', vazio: 'Nenhum MR em draft.' },
  { nome: 'Pendente review', cor: 'review', vazio: 'Ninguém te devendo review.' },
  { nome: 'Pendente merge', cor: 'merge', vazio: 'Nada aprovado esperando merge.' },
  { nome: 'Pendente teste', cor: 'teste', vazio: 'Nada mergeado esperando teste.' },
]
const BACKLOG = ['In Development', 'Selected for Development', 'Refinement', 'Tarefas pendentes', 'Backlog', 'Backlog de Produtos']
// Preparação para QA em diante já saiu da minha mão: não aparece.
const SAIU = ['Ready For Testing QA', 'Preparação para QA', 'Preparação para STG', 'Preparation For Production']
// Card sem MR aberto que eu considero em draft (MR fechado, esperando validação). Tirar quando resolver.
const DRAFT = {}
const col = ETAPAS.map(() => [])
const comMr = new Set()

for (const mr of glab('merge_requests?scope=created_by_me&state=opened&per_page=100')) {
  const aprov = glab(`projects/${mr.project_id}/merge_requests/${mr.iid}/approvals`).approved_by.length
  const key = ticketDe(mr.title)
  if (key) comMr.add(key)
  col[mr.draft ? 1 : aprov >= 2 ? 3 : 2].push({
    key: key || mr.references.full,
    titulo: meta[key]?.titulo || mr.title.replace(/^ME\.PRO \S+ - /, ''),
    status: `${aprov} de 2 aprovações`,
    onde: mr.references.full.split('/').pop(),
    criado: meta[key]?.criado || mr.created_at.slice(0, 10),
    url: mr.web_url,
  })
}

for (const card of Object.values(meta)) {
  if (comMr.has(card.key) || SAIU.includes(card.status)) continue
  if (DRAFT[card.key]) { col[1].push({ ...card, status: DRAFT[card.key], url: `https://me.pro.mercadoe.rocks/${card.key.toLowerCase()}` }); continue }
  col[BACKLOG.includes(card.status) ? 0 : 4].push({ ...card, url: `https://me.pro.mercadoe.rocks/${card.key.toLowerCase()}` })
}
for (const c of col) c.sort((a, b) => b.criado.localeCompare(a.criado))

const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`)
// "[SSO Hipster] B4 - E2E..." vira frente "SSO Hipster" + título "B4 - E2E...".
const partes = (t) => { const m = t.match(/^\[([^\]]+)\]\s*(.*)$/); return m ? [m[1], m[2]] : ['', t] }
const agora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
const [a, m, d] = atualizado.split('-')

const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
const MES3 = MES.map((m) => m.slice(0, 3))
const dia = (iso) => `${+iso.slice(8, 10)} ${MES3[iso.slice(5, 7) - 1]}`
// Cards já vêm do mais novo pro mais antigo; abre um grupo a cada mês de criação.
const lista = (itens) => {
  let mes = ''
  return itens.map((i) => {
    const m = i.criado.slice(0, 7)
    const cab = m !== mes ? `<li class="mes">${MES[m.slice(5) - 1]} ${m.slice(0, 4)}</li>` : ''
    mes = m
    return cab + card(i)
  }).join('')
}

// Projeto = primeira palavra da frente ("Farol Front" e "Farol Hub" viram Farol). Cada um ganha um matiz fixo.
const projeto = (t) => (partes(t)[0].split(' ')[0] || '')
const MATIZ = [220, 120, 30, 285, 350, 180, 60, 255, 95]
const projetos = [...new Set(col.flat().map((i) => projeto(i.titulo)).filter(Boolean))].sort()
const matiz = (t) => { const n = projetos.indexOf(projeto(t)); return n < 0 ? '' : ` style="--h:${MATIZ[n % MATIZ.length]}"` }

const card = (i) => {
  const [frente, titulo] = partes(i.titulo)
  return `<li${matiz(i.titulo)}><a href="${esc(i.url)}" target="_blank" rel="noopener">
<span class="topo-card"><span class="frente">${esc(frente)}</span><time datetime="${i.criado}">${dia(i.criado)}</time></span><span class="titulo">${esc(titulo)}</span>
<span class="pe"><span class="status">${esc(i.status)}${i.onde ? ` em ${esc(i.onde)}` : ''}</span><span class="id">${esc(i.key)}</span></span></a></li>`
}

const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Painel</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap" rel="stylesheet">
<style>
:root{
  --chao:#E9EDF2;--folha:#FFFFFF;--tinta:#18202E;--apagado:#5F6B7E;--linha:#D3DAE4;
  --backlog:#7D8899;--draft:#7A63E6;--review:#C98A0B;--merge:#2B66E0;--teste:#0F9A85;
}
@media (prefers-color-scheme:dark){:root{
  --chao:#141922;--folha:#1E2531;--tinta:#E6EAF0;--apagado:#8C97A8;--linha:#2C3545;
  --backlog:#8E99AA;--draft:#A595FF;--review:#F2B33D;--merge:#6A9BFF;--teste:#35C9AE;
}}
*{box-sizing:border-box}
body{margin:0;padding:24px 16px 48px;background:var(--chao);color:var(--tinta);
  font:15px/1.4 Archivo,system-ui,sans-serif;font-variation-settings:"wdth" 100}
.topo{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:end;justify-content:space-between;max-width:1500px;margin:0 auto 20px}
h1{margin:0;font-size:34px;line-height:1;font-weight:800;font-variation-settings:"wdth" 125;letter-spacing:-.01em}
.quando{margin:6px 0 0;color:var(--apagado);font-size:13px}
input{font:inherit;width:min(320px,100%);padding:9px 12px;border:1px solid var(--linha);border-radius:10px;background:var(--folha);color:var(--tinta)}
input:focus-visible,a:focus-visible{outline:2px solid var(--merge);outline-offset:2px}

/* A esteira: as etapas em sequência, com a contagem grande. */
.esteira{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px;max-width:1500px;margin:0 auto 18px;list-style:none;padding:0}
.esteira li{position:relative}
.esteira li::before{content:"";position:absolute;left:0;right:-16px;top:50px;height:3px;background:var(--c);opacity:.35}
.esteira li:last-child::before{right:0}
.esteira li::after{content:"";position:absolute;left:0;top:44px;width:15px;height:15px;border-radius:50%;background:var(--c);box-shadow:0 0 0 4px var(--chao)}
.esteira b{display:block;font-size:44px;line-height:44px;font-weight:700;font-variation-settings:"wdth" 62;color:var(--c);font-variant-numeric:tabular-nums}
.esteira b.zero{opacity:.35}
.esteira span{display:block;margin-top:24px;font-size:15px;font-weight:700}

main{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px;max-width:1500px;margin:0 auto;align-items:start}
section h2{margin:0 0 10px;font-size:15px;font-weight:700;padding-bottom:8px;border-bottom:3px solid var(--c)}
@media (min-width:901px){section h2{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);margin:0;padding:0;border:0}}
ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
a{display:grid;gap:4px;padding:12px 12px 10px;border-radius:10px;background:var(--folha);border:1px solid var(--linha);color:inherit;text-decoration:none}
a:hover{border-color:var(--c)}
li[style] a{background:color-mix(in srgb,hsl(var(--h) 55% 50%) 4%,var(--folha));border-color:color-mix(in srgb,hsl(var(--h) 45% 50%) 14%,var(--linha))}
li[style] .frente{color:hsl(var(--h) 28% 42%)}
@media (prefers-color-scheme:dark){li[style] .frente{color:hsl(var(--h) 32% 70%)}}
li[style] a:hover{border-color:var(--c)}
.topo-card{display:flex;justify-content:space-between;gap:8px;font-size:12px}
.frente{font-weight:600;color:var(--apagado)}
time{flex:none;color:var(--apagado);font-variant-numeric:tabular-nums}
.mes{display:flex;align-items:center;gap:8px;margin:6px 2px 0;font-size:12px;color:var(--apagado)}
.mes:first-child{margin-top:0}
.mes::after{content:"";flex:1;height:1px;background:var(--linha)}
.titulo{font-weight:600;overflow-wrap:anywhere}
.pe{display:flex;justify-content:space-between;gap:8px;margin-top:4px;font-size:12.5px;color:var(--apagado)}
.status{overflow-wrap:anywhere}
.id{flex:none;font-size:11px;opacity:.7;font-variant-numeric:tabular-nums}
.afazer{max-width:1500px;margin:0 auto 22px;padding:14px 16px;border-radius:10px;background:var(--folha);border:1px solid var(--linha);border-left:4px solid var(--review)}
.afazer h2{margin:0 0 8px;font-size:15px;font-weight:700}
.afazer ul{gap:6px}
.afazer li{position:relative;padding-left:18px;font-size:14px;overflow-wrap:anywhere}
.afazer li::before{content:"";position:absolute;left:2px;top:.5em;width:7px;height:7px;border-radius:50%;background:var(--review)}
.vazio{margin:0;padding:14px 12px;border:1px dashed var(--linha);border-radius:10px;color:var(--apagado);font-size:13px}
[hidden]{display:none!important}

@media (max-width:900px){
  .esteira{grid-template-columns:repeat(5,minmax(0,1fr))}.esteira b{font-size:32px}.esteira span{font-size:11.5px}
  main{grid-template-columns:1fr;gap:28px}
}
</style>
<header class="topo"><div><h1>Painel</h1>
<p class="quando">MRs lidos às ${agora}. Cards do ME Pro de ${d}/${m}/${a}.</p></div>
<input id="q" type="search" placeholder="Filtrar por nome, frente ou ID" aria-label="Filtrar cards" oninput="f(this.value)"></header>
${afazer.length ? `<div class="afazer"><h2>A fazer</h2><ul>${afazer.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
<div id="avisos"></div><script src="../../bots/me-sso-hipster/docs/bot/avisos.js"></script>
<ol class="esteira" aria-label="Quantos cards em cada etapa">
${ETAPAS.map((e, n) => `<li style="--c:var(--${e.cor})"><b class="${col[n].length ? '' : 'zero'}">${col[n].length}</b><span>${esc(e.nome)}</span></li>`).join('')}
</ol><main>
${ETAPAS.map((e, n) => `<section style="--c:var(--${e.cor})"><h2>${esc(e.nome)}</h2>${col[n].length ? `<ul>${lista(col[n])}</ul>` : `<p class="vazio">${esc(e.vazio)}</p>`}</section>`).join('')}
</main>
<script>function f(q){q=q.toLowerCase();document.querySelectorAll('main li:not(.mes)').forEach(li=>li.hidden=!li.textContent.toLowerCase().includes(q));document.querySelectorAll('main li.mes').forEach(m=>{let n=m.nextElementSibling,v=false;while(n&&!n.classList.contains('mes')){v=v||!n.hidden;n=n.nextElementSibling}m.hidden=!v})}</script></html>`

writeFileSync(new URL('index.html', dir), html)
console.log(ETAPAS.map((e, n) => `${e.nome}: ${col[n].length}`).join(' | '))
