---
data: 2026-12-29
ticket: PD-106955
ticket_url: https://me.pro.mercadoe.rocks/pd-106955
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/649
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front]
---

# Composition API no Partner Portal, etapa 6: Farol e fechamento

## Resumo
Converti o Farol para `<script setup lang="ts">`, apaguei os mixins que restavam e fiz o lint recusar Options API. Nenhum fluxo muda.

## Problema
Faltava converter o Farol, ainda existiam mixins em `src/mixins` e nada impedia voltar a escrever componente em Options API.

## Por que
Última etapa do card [PD-106926](https://me.pro.mercadoe.rocks/pd-106926), em cima da [etapa 5](../2026-12-29_PD-106954_assistente-integracoes-partner-portal/README.md). O MR tem como base a branch `feature/PD-106926`.

## Como
- **Farol:** componentes e página em `<script setup lang="ts">`.
- **Lint:** recusa Options API, `mixins` e `<script>` sem `lang="ts"` nos `.vue`, e `.js` em todo o `src`.
- **Rota:** as telas leem a rota com `useRoute()`, que é a da tela aberta. Com `useActiveRoute()`, salvar um conector enquanto outra tela carregava usava o id errado.
- **Sobras:** `src/mixins` e o plugin `09.head.ts` foram apagados, e `useMigrateChannel` foi para `src/composables/migrations`.
- **Documentação:** ADR-078 nova, notas em outras ADRs e guias atualizados.

## Onde
partner-portal: Farol, regras de lint, `src/mixins`, `src/composables/migrations`, ADRs e guias.

## Resultado / impacto
Nada muda para o usuário. Segundo o MR, o Farol foi comparado no navegador com a `develop`, com serviços simulados, em 163 casos, todos iguais. `yarn test` com 8.526 testes passando; `yarn lint`, `yarn typecheck` e `yarn contract:check` sem erro. Não houve teste com login real. Ficam de fora o passo de diagnóstico do Farol (!623), que será convertido no próprio MR, e os problemas antigos achados na comparação. As seis etapas seguem para a `develop` no !650.

## Imagens
Sem prints: sem mudança de tela.
