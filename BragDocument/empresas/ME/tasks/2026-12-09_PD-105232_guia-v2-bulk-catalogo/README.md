---
data: 2026-12-09
ticket: PD-105232
ticket_url: https://me.pro.mercadoe.rocks/pd-105232
mr:
  - https://gitlab.miisy.me/me-dev-portal/developer-portal/-/merge_requests/92
projeto: Plataforma / Dev Portal
tipo: feature
camada: [front]
---

# Guia da V2 do bulk de catálogo do fornecedor no developer portal

## Resumo
Escrevi o guia em pt e en do `POST /v2/supplier-catalogs/{clientId}/price-catalogs/bulk`, que recebe o catálogo de preços do fornecedor como JSON no corpo, em vez do upload de arquivo da v1.

## Problema
O developer portal não tinha guia da V2 do bulk de catálogo de preço, que é o endpoint usado pelo `price-catalog` do integration-hub ([PD-105230](../2026-12-07_PD-105230_price-catalog-fornecedor/README.md)).

## Por que
Fornecedor que integra o catálogo direto pela API precisa saber a diferença entre v1 e v2, os campos e os erros.

## Como
- **Guia (`docs/guides/catalogs/price-catalogs-bulk.md` e versão en):** diferença entre v1 e v2 e quando usar cada uma, pré-requisito (token Bearer, fornecedor vem do token, liberação do comprador), parâmetro `clientId`, tabelas de campos (tipo, obrigatório, limites dos validators), exemplo com curl e JSON, respostas (202, 400, 401, 403, 413, 415, 503) e erros comuns.
- **Fonte:** todo o conteúdo veio do código do supplier-catalogs-api: controller v2, `CreateBulkV2Command` e DTOs, validators, `SupplierCatalogPermissionFilter` e o `swagger-v2.json`.
- **Menu (`docs/.vitepress/config.mts`):** item novo em Catálogos - Fornecedor (pt) e Catalogs - Supplier (en). Junto, corrigi o link do "Product catalog with pictures" no menu en, que apontava pra página em pt.
- **Changelog** pt e en.
- O guia ficou numa página própria, porque o `catalogs/index.md` já é o guia de catálogo de produtos com imagens.

## Onde
developer-portal: `docs/guides/catalogs/price-catalogs-bulk.md`, `docs/en/guides/catalogs/price-catalogs-bulk.md`, `docs/.vitepress/config.mts`, changelogs

## Resultado / impacto
O guia da V2 está no portal, com links pra página de referência gerada do spec `me-integration-supplier-catalogs-api-v2` ([PD-105647](../2026-12-08_PD-105647_supplier-catalogs-spec-v2/README.md)). O MR só entrou depois do spec publicado, porque sem ele o `yarn build` falhava por dead link.

Ficou de fora, por falta de base no código: o significado dos valores de `status` do catálogo e de `permissions` dos grupos, o formato exato do corpo do `400` e o nome do evento do webhook com o resultado.

## Imagens
Sem prints (documentação).
