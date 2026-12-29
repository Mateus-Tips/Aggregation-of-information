---
data: 2026-12-28
ticket: PD-106952
ticket_url: https://me.pro.mercadoe.rocks/pd-106952
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/646
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front]
---

# Composition API no Partner Portal, etapa 3: monitoramento

## Resumo
Converti para `<script setup lang="ts">` as telas de Execuções, Tráfego, Eventos e Submissão de Documentos e troquei os mixins delas por composables. Filtros, listas, detalhes e requisições continuam iguais.

## Problema
As telas de monitoramento ainda estavam em Options API e usavam mixins para grade, barra de filtros e linha do tempo.

## Por que
Terceira etapa do card [PD-106926](https://me.pro.mercadoe.rocks/pd-106926), em cima da [etapa 2](../2026-12-28_PD-106951_telas-organizacao-webhook-migracao-dashboard-partner-portal/README.md). O MR tem como base a branch `feature/PD-106926`.

## Como
- **Telas:** `src/components/monitoring`, `src/components/events` e `src/pages/monitoring`.
- **Composables:** em `src/composables/monitoring`, substituem os mixins da grade, da barra de filtros e da linha do tempo, que foram apagados.
- **Dashboard:** usa o `isRequestAborted` de `src/utils/shared`, no lugar de uma cópia própria.

## Onde
partner-portal: componentes e páginas de monitoramento e eventos, `src/composables/monitoring`.

## Resultado / impacto
Nada muda para o usuário. Segundo o MR, comparando no navegador com a versão anterior, com serviços simulados: 41 cenários e 289 passos (filtros, filtros salvos, busca, paginação, ordenação, erro 500, lista vazia, idioma, link direto, voltar e avançar, reenvio e detalhe) com DOM, texto, URL, foco, requisições e console iguais. `yarn test` passando; `yarn lint`, `yarn typecheck`, `yarn contract:check` e `yarn build` sem erro. Os specs alcançam o mesmo valor pelo composable (`vm.grid.X`) ou pela tela montada; saiu só a verificação de `filterFields`, um apelido que deixou de existir. Não houve teste com login real. Integrações, conectores e assistente ficam para as próximas etapas.

## Imagens
Sem prints: sem mudança de tela.
