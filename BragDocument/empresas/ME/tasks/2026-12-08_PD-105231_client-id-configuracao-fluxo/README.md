---
data: 2026-12-08
ticket: PD-105231
ticket_url: https://me.pro.mercadoe.rocks/pd-105231
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/561
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [front]
---

# Client ID do catálogo de preço vira configuração do fluxo no wizard

## Resumo
No fluxo inbound de catálogo de preço do fornecedor, o Client ID do comprador ganhou uma seção própria no wizard, "Configuração do fluxo", e saiu da URL e dos exemplos de chamada. É o front da [PD-105230](../2026-12-07_PD-105230_price-catalog-fornecedor/README.md).

## Problema
O hub passou a usar sempre o Client ID salvo no fluxo e descartar o que vem na chamada. No wizard, o campo ficava junto dos parâmetros de query, que servem só pra teste, e aparecia na URL e no curl.

## Por que
Mostrar o campo como parâmetro de chamada levaria o fornecedor a achar que precisa mandar o valor em cada requisição.

## Como
- **Operações (`integrationOperations.js`):** lê o `flowQueryParameters` que o hub manda em cada operação e ganha `isFlowQueryParameter` e `withoutFlowQueryParameters`.
- **Passo de parâmetros (`IntegrationWizardParametersStep.vue`):** os parâmetros fixos vão pra seção "Configuração do fluxo", com título e tooltip próprios e a mesma validação. A URL de execução, a dica e o curl da execução manual não incluem o `clientId`.
- **Modal de publicação (`IntegrationActivatedSuccess.vue`):** Endpoint URL e curl também saem sem o `clientId`.
- **i18n:** `flowParametersTitle`, `flowParametersTooltip` e `queryParameterNames.clientId` ("ID do comprador") nos 6 idiomas.
- **Testes:** helpers, seção nova, URL/dica/ajuda sem o parâmetro fixo e modal de publicação.
- **Docs:** item "Flow settings" em `docs/agents/integrations-wizard.md`.

## Onde
partner-portal: wizard de integração (passo de parâmetros, modal de publicação), `integrationOperations.js`, locales, `docs/agents/integrations-wizard.md`

## Resultado / impacto
O fornecedor configura o comprador uma vez no fluxo, e os exemplos de chamada mostram só o que ele precisa mandar. Documentos sem `flowQueryParameters` (todos os de comprador) não mudam.

Ficou fora a lista de compradores vinculados no lugar do campo de texto, porque precisa de endpoint novo no grpc/supplier.

## Imagens
O MR entrou sem prints. A seção Evidências dizia que o `price-catalog` só aparece pro fornecedor depois do hub no trunk.
