---
data: 2026-12-07
ticket: PD-105230
ticket_url: https://me.pro.mercadoe.rocks/pd-105230
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/335
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/359
  - https://gitlab.miisy.me/devops/helm/plataforma/partner-portal/-/merge_requests/86
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [back]
---

# Primeiro contrato inbound de fornecedor: price-catalog

## Resumo
O hub ganhou o primeiro documento inbound de fornecedor, o `price-catalog`, que envia o book de catálogo de preço pro bulk V2 da Supplier Catalogs API. O comprador de destino (`clientId`) virou configuração fixa do fluxo.

## Problema
O hub não tinha nenhum contrato inbound com audiência de fornecedor. E o `clientId` vinha na chamada do ERP do fornecedor, sem ficar salvo no fluxo.

## Por que
Com o `clientId` fixo no fluxo, o ERP do fornecedor não manda mais esse valor, e o hub usa sempre o que foi salvo.

## Como
- **Manifest:** documento `price-catalog` (inbound, audiência `supplier`), operação `create` apontando pro `POST /v2/supplier-catalogs/{clientId}/price-catalogs/bulk`, com `externalReferenceExpression` = `clientPriceCatalogId`.
- **Parâmetros fixos no fluxo (`flowQueryParameters`):**
  - campo novo e opcional por operação no manifest;
  - obrigatório ao criar e alterar o fluxo (REST e MCP); o import salva sem ele e lista o campo em `configsToFill`, e a execução responde 400 até preencher;
  - flow de schedule recusa operação com o campo (422) até a PD-105031;
  - na execução, o valor salvo no trigger substitui o da chamada (`InboundOperation.WithFlowQueryParameters` no `ExecuteFlowHandler`).
- **Exposição:** `GET v1/document-types` traz `flowQueryParameters` em cada operação pro portal mostrar como configuração. `GET v1/flows/{id}` e o exemplo de chamada do MCP deixam de pedir esses parâmetros.
- **Supplier Catalogs API:** novo `SupplierCatalogsApiService` no `MeInboundExecutor`. Sem a config `MeApiConfiguration.SupplierCatalogs`, usa `/v2/supplier-catalogs/` no host de `Orders`.
- **Testes:** domínio, handler (valor salvo vence o da chamada), contrato da operação, matriz do manifest, executor e fallback da URL v2.
- **Docs:** `reference.md`, `infrastructure.md` e `swagger.json` regenerado.

## Onde
integration-hub: manifest, `InboundOperation`, `ExecuteFlowHandler`, `DocumentTypeEntry`, `SupplierCatalogsApiService`, `MeInboundExecutor`, endpoints de document-types e flows, MCP, docs

## Resultado / impacto
Fornecedor consegue integrar o catálogo de preço pelo hub, com o comprador definido no fluxo. A permissão do par cliente/fornecedor fica com a API (403 quando a flag do vínculo não está ligada).

Faltava o spec da V2 no devspace: o pipeline só publicava o Swagger da V1, então o `/contract` do `price-catalog` (campos da tela de mapeamento) respondia 422. A execução não depende do spec. A publicação por versão entrou na [PD-105645](../2026-12-08_PD-105645_swagger-por-versao-build/README.md), [PD-105646](../2026-12-08_PD-105646_pipeline-publica-swagger-versoes/README.md) e [PD-105647](../2026-12-08_PD-105647_supplier-catalogs-spec-v2/README.md).

Com o spec publicado, o !359 (mergeado em 2026-12-09) apontou o `documentRef` do `price-catalog` no manifest pra `me-integration-supplier-catalogs-api-v2.json`, e o contrato e o mapeamento passaram a ler da V2. O manifest é gravado no Mongo a cada boot, então o deploy já atualiza o catálogo.

No teste ponta a ponta em trunk, a entrega falhava com `POST http://order-api.order-core-trunk:8080/v2/supplier-catalogs/.../price-catalogs/bulk -> 404`: sem `MeApiConfiguration.SupplierCatalogs`, o fallback montava a URL no host do Orders. O !86 no Helm do partner-portal (mergeado em 2026-12-11) criou `MeApiConfiguration__SupplierCatalogs` apontando pro serviço `supplier-catalogs` do namespace `product-core-{env}`, no bloco `integration_hub_env`, então API, router e scheduler recebem juntos.

O front do campo Client ID entrou na [PD-105231](../2026-12-08_PD-105231_client-id-configuracao-fluxo/README.md).

## Imagens
Sem prints (back).
