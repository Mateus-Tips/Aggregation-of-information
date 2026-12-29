---
data: 2026-12-29
ticket: PD-106954
ticket_url: https://me.pro.mercadoe.rocks/pd-106954
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/648
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front]
---

# Composition API no Partner Portal, etapa 5: assistente de integrações

## Resumo
Converti para `<script setup lang="ts">` o assistente de integrações e troquei o mixin de 1.173 linhas por composables separados por assunto. Etapas, rascunho, mapeamento, teste e publicação continuam iguais.

## Problema
O assistente de integrações ainda estava em Options API, com dois mixins (`integrationWizard.js` e `meField.js`), um deles com 1.173 linhas.

## Por que
Quinta etapa do card [PD-106926](https://me.pro.mercadoe.rocks/pd-106926), em cima da [etapa 4](../2026-12-28_PD-106953_telas-integracoes-conectores-partner-portal/README.md). O MR tem como base a branch `feature/PD-106926`.

## Como
- **Componentes:** `src/components/integrations-wizard`, com o canvas de mapeamento, e a página `src/pages/integrations/[id]/[step].vue`.
- **Composables (`src/composables/integrations`):** fluxo, etapas, mapeamento, rascunho, publicação e carga ficam em arquivos próprios. O `useIntegrationWizard` só liga um ao outro.
- **Mixins:** `integrationWizard.js` e `meField.js` foram apagados.
- **Documentação:** guia do assistente e ADRs 052, 053, 062, 066 e 076 citam os composables.

## Onde
partner-portal: componentes do assistente, página `[id]/[step].vue`, `src/composables/integrations`.

## Resultado / impacto
Nada muda para o usuário. Segundo o MR, comparando no navegador com a versão anterior, com serviços simulados, em cerca de 600 fluxos (entrada, saída, agendada, evento e Product Search, em edição, leitura e suspensa, canvas, rascunho, saída com mudança pendente, teste, publicação, erros e celular): mesmo comportamento, com duas diferenças de tempo que não vêm da conversão. `yarn test` com 8.503 testes passando; `yarn lint`, `yarn typecheck` e `yarn contract:check` sem erro. Os specs dos mixins foram para os composables com a mesma contagem de `expect`. No canvas, espiões de método interno viraram verificação do efeito. Não houve teste com Hub, Pusher ou login reais. As telas do Farol esperam o !623.

## Imagens
Sem prints: sem mudança de tela.
