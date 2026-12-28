---
data: 2026-12-28
ticket: PD-106950
ticket_url: https://me.pro.mercadoe.rocks/pd-106950
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/643
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front]
---

# Composition API no Partner Portal, etapa 1: composables base e componentes comuns

## Resumo
Criei os composables que substituem o `this` e os mixins de uso geral e converti os componentes comuns para `<script setup lang="ts">`. Telas, textos, props e eventos continuam iguais.

## Problema
Os componentes comuns ainda usavam Options API, `this` e mixins, e as telas de domínio dependem deles para migrar.

## Por que
Primeira etapa do card [PD-106926](https://me.pro.mercadoe.rocks/pd-106926) (telas para Composition API em TypeScript). Vem depois da [conversão para TypeScript](../2026-12-28_PD-106925_javascript-para-typescript-partner-portal/README.md). A etapa 2 é a [PD-106951](../2026-12-28_PD-106951_telas-organizacao-webhook-migracao-dashboard-partner-portal/README.md). O MR tem como base a branch `feature/PD-106926`.

## Como
- **Composables (`src/composables/shared`):** `usePortalI18n`, `useActiveRoute`, `useMeField`, `useValidation`, `usePageLoad` e `useRequestModal`.
- **Componentes:** `me`, `shared`, `inputs`, `utils`, layouts, `app.vue`, `error.vue` e os da raiz de `src/components`.
- **Mixins:** continuam para as telas ainda não convertidas. `validation.js` passa a dividir a regra com o composable em `src/utils/shared/validationTree.ts`.
- **Testes:** `tests/setup/nuxtApp.setup.js` faz `useNuxtApp()` devolver os `global.mocks` de cada montagem, então os specs seguem passando os mocks do mesmo jeito.
- **Dependência de desenvolvimento:** `@types/codemirror`.

## Onde
partner-portal: `src/composables/shared`, `src/components`, layouts, `app.vue`, `error.vue`, `src/utils/shared/validationTree.ts` e setup de testes.

## Resultado / impacto
Nada muda para o usuário. Segundo o MR, comparando no navegador com a versão anterior, com serviços simulados: 48 telas, 27 modais e painéis e 15 roteiros de teclado e campos com DOM, foco, valores e console iguais; 111 cenários de fluxo com 1.380 chamadas de API em cada versão, iguais (um cenário variou só nas tentativas de WebSocket que o simulador recusa). `yarn test` com 8500 testes passando; `yarn lint`, `yarn typecheck`, `yarn contract:check` e `yarn build` sem erro. Uma verificação foi trocada: o título da aba em `error.spec.js` passa a ser conferido pelo `useHead`, porque `head()` deixou de existir. Não houve teste com login real. Páginas e componentes de domínio ficam para as próximas etapas.

## Imagens
Sem prints: sem mudança de tela.
