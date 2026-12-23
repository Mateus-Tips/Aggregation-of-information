---
data: 2026-12-23
ticket: PD-106596
ticket_url: https://me.pro.mercadoe.rocks/pd-106596
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/629
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front, bff]
---

# Port das telas que faltam para Nuxt 4 e Vue 3 no Partner Portal

## Resumo
Todas as telas que faltavam do Partner Portal passam a rodar no Nuxt 4 e no Vue 3, com a mesma informação, as mesmas ações e os mesmos fluxos. É a etapa 7 da migração. O MR também corrige a sessão antiga que voltava e devolve ao Jenkins o build e a suíte completos.

## Problema
Depois do esqueleto, dos componentes e dos layouts, as telas ainda estavam em Vue 2: `yarn build` falhava e vários arquivos de teste não passavam. Além disso, uma renovação de sessão atrasada podia trazer a sessão anterior de volta.

## Por que
Etapa 7 da migração ([PD-106589](https://me.pro.mercadoe.rocks/pd-106589)), depois da [PD-106595](../2026-12-23_PD-106595_layouts-navegacao-login-nuxt4-partner-portal/README.md). O MR entrou na branch `feature/PD-106589`, não na develop. Foi entregue em 5 partes, todas no mesmo MR.

## Como
- **Sessão:** um cookie ponteiro guarda a geração atual e os pedaços da sessão levam a geração no nome. Só login, troca de organização e logout mudam o ponteiro. A troca usa `POST /api/auth/refresh?replace=true`; a renovação após um 401 usa a rota sem parâmetro.
- **Base das telas:** rotas dinâmicas `_id`, `_step` e `_executionId` viraram `[id]`, `[step]` e `[executionId]` (mesmos nomes de rota). Mixin de validação próprio com o contrato do vuelidate, sem pacote novo. `CodeEditor.vue` direto sobre `codemirror@5`, no lugar do `vue-codemirror`. O compilador volta a preservar o espaço entre elementos como no Vue 2.
- **Telas:** Organização, Membros, API Keys e Webhooks (parte 1); Integrações, assistente, Conectores e Farol de Integração (parte 2); Dashboard e Monitoramento (parte 3); Migrações (parte 4).
- **Parte 5:** remoção do que ficou sem uso (`LayoutContainer`, `Overlay`, `EventCard`, `@nuxt/scripts`, `@tailwindcss/vite`), mudança do período de abertura de Eventos e volta de `yarn build`, `yarn test` e `yarn test --coverage` no Jenkins, sem lista de arquivos.
- **Eventos (aprovado pelo usuário):** a tela abre com "Últimos 7 dias" marcado, porque o BFF já buscava só 7 dias e o rótulo dizia "Todo período". "Todo período" busca sem data. "Limpar filtros" volta aos 7 dias. Filtro antigo sem data vale 7 dias, como na develop.
- **Defeitos que já existiam na develop, em commits separados:** aviso de sucesso ao excluir membro, erro sem resposta do servidor mostrado em Membros e Webhooks, clique duplo em Salvar domínio criando um só, usuário fora do log do gRPC, confirmação de submissão em produção que travava depois de clique duplo.
- **Merge da develop:** traz o PD-106576. A URL de execução mostrada ao parceiro passa a vir de `NUXT_PUBLIC_INTEGRATION_PUBLIC_API_BASE_URL`.

## Onde
partner-portal: telas em `src` (Organização, Membros, API Keys, Webhooks, Integrações, assistente, Conectores, Farol, Dashboard, Monitoramento, Migrações), BFF de sessão (`/api/auth/refresh`), `CodeEditor.vue`, `Jenkinsfile`. ADR-004 (editor sem `vue-codemirror`) e ADR-023 (período de Eventos) emendadas.

## Resultado / impacto
Lint sem pendências e suíte completa verde: 448 arquivos, 8.112 testes. Comparação com a develop em Chromium com API simulada (24 roteiros nas partes 2 e 4, e os mesmos roteiros na parte 3): os corpos enviados à API são iguais. Diferenças aceitas: lista ordena por clique no cabeçalho (antes era menu) e a resposta atrasada de uma migração já deixada é ignorada.

Limites e pendências:
- Não rodaram os E2E com login real; os cenários foram feitos com API simulada.
- Limites da sessão, aceitos pelo usuário e que entram na ADR da etapa 9: se a resposta atrasada for a da própria troca e houver logout nesse intervalo, a sessão ainda volta; duas respostas atrasadas de gerações diferentes, com 200 organizações, passam do limite de cabeçalho do Node (HTTP 431).
- Fora do escopo: tema escuro, zoom e os 6 idiomas na tela (etapa 8, [PD-106597](../2026-12-23_PD-106597_e2e-sessao-cookie-varredura-final-partner-portal/README.md)); virada e deploy (etapa 9, [PD-106598](https://me.pro.mercadoe.rocks/pd-106598)).
- Depende de: no deploy da etapa 9, o Helm precisa de `NUXT_PUBLIC_INTEGRATION_PUBLIC_API_BASE_URL` com o valor de `PORTAL_PUBLIC_GATEWAY_API`.

## Imagens
Sessão e APIs simuladas, pares antes (develop) e depois, em desktop e 390x844. Prints no upload do MR:
- [API Keys, Membros, Organização e Webhooks](https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/629) (`/uploads/7eb3acd4b0881f1ac32ac77befcc16d1/pair-1.png` a `/uploads/55c21b1507bcdd5f469265ded2acbd66/pair-6.png`)
- Conectores, Farol, Minhas Integrações e assistente (`/uploads/0c2051802c4350a3b2e635d97f03b7ba/pair-1.png`)
- Dashboard, Eventos, Execuções e Tráfego (`/uploads/79ebce46e7e35a844a37e7a714b3b25d/pair-1.png`)
- Migrações, 16 telas no build de produção (`/uploads/27e2844fcf0cac027ffa88233d898ab7/all.png`)
- Eventos, abertura e "Todo período" (`/uploads/73cb2c6561814fcfa6e82995e6359ed9/S_events.png`)
