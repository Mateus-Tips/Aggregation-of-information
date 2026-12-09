---
data: 2026-12-08
ticket: PD-105646
ticket_url: https://me.pro.mercadoe.rocks/pd-105646
mr:
  - https://gitlab.miisy.me/jenkins-group/shared-libraries/-/merge_requests/268
  - https://gitlab.miisy.me/jenkins-group/shared-libraries/-/merge_requests/270
projeto: Plataforma / Dev Portal
tipo: feature
camada: [infra]
---

# Pipeline .NET publica todas as versões do OpenAPI no devspace

## Resumo
O `me.dotnet.core.pipeline` da shared-library passou a publicar no devspace cada `swagger-vN.json` gerado no build, com id `<name>-vN`. Por enquanto está na `me-beta`.

## Problema
O estágio `Publish OpenApi` só mandava o `swagger.json`, então só a v1 de cada API chegava no developer portal.

## Por que
É o par de pipeline da [PD-105645](../2026-12-08_PD-105645_swagger-por-versao-build/README.md), que passou a gerar um arquivo por versão.

## Como
- **!268:** primeira versão, com o parâmetro opcional `openApiVersions` no Jenkinsfile (`['v1','v2']`), checando se o arquivo de cada versão existe antes de enviar.
- **!270:** troca o parâmetro por publicação automática, alinhada com o Vega. Depois do `swagger.json` (id `name`, igual hoje), o estágio lista os `swagger-*.json` em `/app` (`sh` com `ls`, sem plugin novo) e publica cada um com id `<name>-vN`, mesma credencial e grupo. Sem esses arquivos, a chamada é a mesma de hoje. Go não mudou.
- **`README.md`:** comportamento descrito na seção do .NET Core.
- **`tests/DotnetOpenApiVersionsTest.groovy`:** sem arquivos extras, com `swagger-v2.json`, com várias versões e branch sem publicação, comparando os comandos curl exatos.

## Onde
shared-libraries: `dotnet/core/Pipeline.groovy`, `README.md`, `tests/DotnetOpenApiVersionsTest.groovy`

## Resultado / impacto
Qualquer API .NET com mais de uma versão publica todas no devspace sem mudar o Jenkinsfile. O devspace (`PUT v1/openapi/{componentId}`) aceita id novo e dispara o build do portal do grupo.

Falta validar pelo supplier-catalogs-api ([PD-105647](../2026-12-08_PD-105647_supplier-catalogs-spec-v2/README.md)) e promover pra master.

## Imagens
Sem prints (só pipeline).
