---
data: 2026-12-28
ticket: PD-106953
ticket_url: https://me.pro.mercadoe.rocks/pd-106953
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/647
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front]
---

# Composition API no Partner Portal, etapa 4: integrações e conectores

## Resumo
Converti para `<script setup lang="ts">` as telas de conectores e de integrações. Formulários, listas, publicação e requisições continuam iguais.

## Problema
As telas de conectores e integrações ainda estavam em Options API, com dois mixins de conector.

## Por que
Quarta etapa do card [PD-106926](https://me.pro.mercadoe.rocks/pd-106926), em cima da [etapa 3](../2026-12-28_PD-106952_telas-monitoramento-partner-portal/README.md). O MR tem como base a branch `feature/PD-106926`.

## Como
- **Conectores:** componentes e páginas de lista, criação e edição.
- **Integrações:** Minhas Integrações, templates, criação, detalhe e etapas do catálogo.
- **Composables:** `useTestConnection` e `useConnectorResources` substituem os dois mixins de conector, que foram apagados.

## Onde
partner-portal: componentes e páginas de conectores e integrações, `src/composables`.

## Resultado / impacto
Nada muda para o usuário. Segundo o MR, comparando no navegador com a versão anterior, com serviços simulados: 524 casos (conector em todos os tipos de autenticação, teste de conexão, canvas, integrações inbound, outbound, agendada, evento e catálogo, publicar, suspender, excluir, exportar e importar, erros, celular e idiomas) com DOM, texto, URL, foco, requisições e console iguais. `yarn test` com 8.509 testes passando; `yarn lint`, `yarn typecheck`, `yarn contract:check` e `yarn build` sem erro. Os specs de conector que chamavam `methods.x.call(ctx)` agora montam a página e conferem o mesmo resultado. Não houve teste com login real; salvar conector com chave privada válida foi coberto só por teste unitário. O assistente e a página `[id]/[step].vue` ficam na etapa 5; as telas do Farol esperam o !623.

## Imagens
Sem prints: sem mudança de tela.
