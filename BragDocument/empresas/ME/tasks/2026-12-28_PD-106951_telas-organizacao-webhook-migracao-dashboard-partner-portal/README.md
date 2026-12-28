---
data: 2026-12-28
ticket: PD-106951
ticket_url: https://me.pro.mercadoe.rocks/pd-106951
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/644
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front]
---

# Composition API no Partner Portal, etapa 2: organizações, API Keys, usuários, migrações, webhooks e dashboard

## Resumo
Converti para `<script setup lang="ts">` as telas de organizações, API Keys, usuários, migrações, webhooks, dashboard, login e developers. Telas, textos, rotas e dados enviados continuam iguais.

## Problema
Essas telas ainda estavam em Options API, com `asyncData`, `head` e `validations`.

## Por que
Segunda etapa do card [PD-106926](https://me.pro.mercadoe.rocks/pd-106926), em cima da [etapa 1](../2026-12-28_PD-106950_composables-base-componentes-comuns-partner-portal/README.md). O MR tem como base a branch `feature/PD-106926`.

## Como
- **Telas:** componentes `organization`, `apikeys`, `user`, `migrations`, `webhooks`, `dashboard` e `developers`, e as páginas correspondentes.
- **Carga da página:** `loadAsyncData(load)` recebe só a função de carga. O título da aba passa a vir do `useHead`.
- **Webhooks:** a auditoria de credenciais virou o composable `useWebhookAudit`.
- **Removidos por falta de uso:** `src/mixins/requestModal.js` e `src/constants/shared/fields.ts`.
- **Docs:** `docs/agents/ui.md` descreve o novo jeito de carregar a página.

## Onde
partner-portal: componentes e páginas das telas citadas, `src/composables`, `docs/agents/ui.md`.

## Resultado / impacto
Nada muda para o usuário. Segundo o MR, comparando no navegador com a versão anterior, com serviços simulados: 11 rotas em desktop, celular e 6 idiomas, com estado vazio e erro 500, com texto, DOM, campos e console iguais; mais de 200 casos de formulário, modal, planilha, webhooks e assistentes de migração com requisições e telas iguais; saída da configuração inicial com rascunho pendente (7 casos) igual. `yarn test` com 8502 testes passando; `yarn lint`, `yarn typecheck`, `yarn contract:check` e `yarn build` sem erro. Como `asyncData`, `head` e `validations` deixaram de existir, os specs conferem o mesmo valor na página montada; nenhuma verificação foi retirada. Não houve teste com login real. Monitoramento, integrações e assistente ficam para as próximas etapas.

## Imagens
Sem prints: sem mudança de tela.
