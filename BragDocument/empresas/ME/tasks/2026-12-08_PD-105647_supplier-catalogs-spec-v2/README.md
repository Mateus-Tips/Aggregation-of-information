---
data: 2026-12-08
ticket: PD-105647
ticket_url: https://me.pro.mercadoe.rocks/pd-105647
mr:
  - https://gitlab.miisy.me/meweb/api/supplier-catalogs-api/-/merge_requests/94
projeto: Plataforma / Dev Portal
tipo: feature
camada: [back, infra]
---

# Supplier Catalogs API publica o spec da V2

## Resumo
O supplier-catalogs-api foi o primeiro consumidor do Swagger por versão: atualizei o pacote e apontei o Jenkinsfile pra `me-beta`, pra publicar o spec do bulk V2 no developer portal.

## Problema
Só a V1 saía no devspace. O integration-hub não achava o contrato do `POST /v2/supplier-catalogs/{clientId}/price-catalogs/bulk`, e o mapeamento do catálogo de preço do fornecedor travava ([PD-105230](../2026-12-07_PD-105230_price-catalog-fornecedor/README.md)).

## Por que
O `/contract` do `price-catalog` no hub depende do spec publicado pra montar a tela de mapeamento.

## Como
- **`Directory.Packages.props`:** `ME.AspNet.Extensions.*` de 10.16.5 pra 10.17.0, que gera o `swagger-v2.json` no build ([PD-105645](../2026-12-08_PD-105645_swagger-por-versao-build/README.md)).
- **`Jenkinsfile`:** `@Library('me-beta')`, que publica cada `swagger-vN.json` como `me-integration-supplier-catalogs-api-vN` ([PD-105646](../2026-12-08_PD-105646_pipeline-publica-swagger-versoes/README.md)). Volta pra `me` quando a shared-library for promovida pra master.
- **`UnitTestBase.cs`:** `ClientId` no usuário fake, que o `IApplicationUserService` ganhou no pacote novo.
- **`.gitignore`:** ignora `swagger-*.json`.

## Onde
supplier-catalogs-api: `Directory.Packages.props`, `Jenkinsfile`, `tests/Application.UnitTests/UnitTestBase.cs`, `.gitignore`

## Resultado / impacto
No build local, o `swagger.json` saiu com os 16 paths da V1, idêntico ao da 10.16.7, e o `swagger-v2.json` só com o bulk V2, título "Supplier Catalogs API (v2)". O `dotnet test` passou 341 testes.

O spec ficou disponível em `developer.me.com.br/openapi/me-integration-supplier-catalogs-api-v2.json`. Com ele, entraram o guia da V2 no developer portal ([PD-105232](../2026-12-09_PD-105232_guia-v2-bulk-catalogo/README.md)) e o `price-catalog` do hub lendo da V2 ([PD-105230](../2026-12-07_PD-105230_price-catalog-fornecedor/README.md), !359).

## Imagens
Sem prints (back).
