---
data: 2026-12-22
ticket: PD-106571
ticket_url: https://me.pro.mercadoe.rocks/pd-106571
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/618
projeto: Partner Portal (iPaaS)
tipo: testes
camada: [front]
---

# Fixtures de contrato das APIs com a spec publicada

## Resumo
O `yarn contract:check` do Partner Portal voltou a ficar verde: as fixtures de OpenAPI foram baixadas de novo da spec publicada em developer.me.com.br/openapi e os testes que travavam o conteúdo antigo foram ajustados.

## Problema
As fixtures não batiam com a spec publicada em 8 operações, então o `contract:check` estava vermelho na develop (diferenças citadas na [PD-106322](../2026-12-21_PD-106322_resolutions-glob-minimatch-partner-portal/README.md)).

## Por que
Deixar o contrato verde de novo, sem mudar código do portal. A tela de envio de documentos já usa a spec ao vivo pelo BFF, então o comportamento em produção não muda.

## Como
- **Fixtures:** `yarn fixtures:openapi` baixa as specs e versiona `tests/unit/fixtures/openapi/*.json` e `documentSubmission/schema-order.json` (cópia byte a byte).
- **`openapiContract.spec.js`:** acha o body do `POST /v1/orders` pelo path, porque a spec deixou de usar `$ref` para `CreateCommand2`.
- **`schemaEndpoint.spec.js`:** aceita o novo summary do contrato de compra. O fallback para `''` ganhou teste próprio, com uma spec sem summary.
- **`normalizeJsonSchema.spec.js`:** 125 campos nullable no body do pedido (eram 115), conferido contra os 125 `nullable: true` da spec crua.
- **As 8 diferenças:** product create e update, contract create, order create e update, orderDelivery create, supplier create e update. Todas sem impacto no código; a mais relevante é a do contract/create, em que a tela de envio passa a recusar item sem `productIdentification` e imposto sem `name`.

## Onde
partner-portal: `tests/unit/fixtures/openapi/` e specs de contrato em `tests/unit`.

## Resultado / impacto
`yarn contract:check` OK (8 specs, 10 documentos, sem drift). `yarn lint:fix` sem diff, `yarn test` com 373 suítes e 6923 testes passando, `yarn build` ok. O MR entrou na develop, mergeado por Rafael Viegas de Oliveira.

## Imagens
Sem prints: só fixtures de contrato.
