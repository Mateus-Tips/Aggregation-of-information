---
data: 2026-12-08
ticket: PD-105645
ticket_url: https://me.pro.mercadoe.rocks/pd-105645
mr:
  - https://gitlab.miisy.me/meweb/package/aspnet-extensions/me-aspnet-extensions/-/merge_requests/81
projeto: Plataforma / Dev Portal
tipo: feature
camada: [back]
---

# Build gera um Swagger por versão de API

## Resumo
O me-aspnet-extensions passou a gerar um `swagger-{versão}.json` para cada versão extra da API, de forma automática. Antes, só a v1 saía no build e nenhuma API do developer portal tinha `/v2`.

## Problema
O build só gerava o documento `v1` no `swagger.json`. APIs com mais de uma versão nunca publicavam as outras no devspace e no developer portal.

## Por que
A V2 do bulk de catálogo de preço do supplier-catalogs-api não aparecia no portal, e o integration-hub precisa desse contrato pro mapeamento do `price-catalog` ([PD-105230](../2026-12-07_PD-105230_price-catalog-fornecedor/README.md)). O caminho foi alinhado com o Vega: um spec por versão, automático, só com `GenerateSwaggerOnBuild=true`.

## Como
- **Target `SwaggerPostBuildTarget`:** o primeiro `dotnet swagger tofile` continua igual, mas passa a env `ME_SWAGGER_VERSIONS_FILE`. A app grava nesse arquivo (`obj/swagger-versions.txt`) as versões registradas, e o target gera `swagger-{versão}.json` na mesma pasta pra cada versão além da principal. Não tem propriedade nova.
- **`ConfigureSwaggerOptions`:** escreve as versões no arquivo só quando a env existe, então nada muda em runtime. Com mais de uma versão, os docs que não são v1 ganham sufixo (ex.: `Supplier Catalogs API (v2)`), pra não aparecer duas entradas iguais no portal.
- **README do WebApi:** documenta o comportamento e corrige o caminho padrão do `SwaggerOutputPath`.
- **ADR-007** e testes (docs extras via msbuild, escrita do arquivo de versões, regra de título). Versão 10.17.0.

## Onde
me-aspnet-extensions: `SwaggerPostBuildTarget`, `ConfigureSwaggerOptions`, README do WebApi, ADR-007

## Resultado / impacto
Com pacote local e sem nenhuma propriedade nova nos consumidores:
- supplier-catalogs-api: `swagger.json` idêntico ao do master e `swagger-v2.json` só com o bulk V2;
- currency-api e location-api: `swagger.json` idêntico e nenhum arquivo extra.

Das 24 APIs que publicam no devspace, só a supplier-catalogs-api tem mais de uma versão. Pras outras, o upgrade não muda nada.

A publicação no devspace é a [PD-105646](../2026-12-08_PD-105646_pipeline-publica-swagger-versoes/README.md), e o primeiro consumidor é a [PD-105647](../2026-12-08_PD-105647_supplier-catalogs-spec-v2/README.md).

## Imagens
Sem prints (build).
