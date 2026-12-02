---
data: 2026-12-01
ticket: PD-105079
ticket_url: https://me.pro.mercadoe.rocks/pd-105079
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/331
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [back]
---

# Eventos que o Router escuta, por tipo de documento

## Resumo
Cada tipo de documento outbound declara no manifest os eventos que o Router realmente escuta, e o `GET /v1/document-types` devolve essa lista em `events`. Assim, a tela de criar integração de eventos pode mostrar só os eventos que de fato disparam.

## Problema
Na tela, dava pra escolher combinações que nunca disparam, como `service-sheet-document` + `deleted`, porque não existe tópico pra isso.

## Por que
A tela precisa saber quais eventos existem pra cada documento.

## Como
- **Manifest e `EventTopics`:**
  - cada entrada outbound ganhou `events`;
  - os dois ficaram só com os 25 tópicos que o Helm liga ([PD-105018](../2026-12-01_PD-105018_router-liga-topicos-documento/README.md));
  - os 35 tópicos sem consumer saíram do Router e voltam junto com o consumer;
  - `user` e `business-organization` ficam com `[]`.
- **Domínio (`DocumentTypeEntry`):** campo novo `Events`, sem duplicados. Evento vazio ou repetido gera erro de regra. No inbound fica null.
- **Persistência:** `Events` foi mapeado no Mongo e entrou no upsert da migration 0007, então a lista é atualizada a cada boot.
- **API e MCP:**
  - `events` no item do `GET /v1/document-types` e no `list_document_types`, só pra outbound;
  - `swagger.json` e o README das tools atualizados.
- **Testes:**
  - domínio, handler e gravação no Mongo;
  - `ManifestEvents_MatchTheTopicsTheRouterReads`, que quebra se o manifest e o `EventTopics` ficarem diferentes.
- **`AGENTS.md`:** ligar um tópico novo agora significa mexer em quatro lugares: ACL no Redpanda, consumer no Helm, `EventTopics` e manifest.

## Onde
integration-hub: `document-types.manifest.json`, `EventTopics`, `DocumentTypeEntry`, migration 0007, `GetAllDocumentTypes`, MCP `list_document_types`, `swagger.json`, `AGENTS.md`

## Resultado / impacto
O dado já existe na API e no MCP. A tela que filtra os eventos fica com o Schneider.

O endpoint de detalhe (`GET /v1/document-types/{id}`) não devolve `events`. Se a tela precisar dele lá, é um ajuste pequeno.

No review deste MR, o `events` chegou na API mas não no MCP. Isso virou a regra de paridade da [PD-105224](../2026-12-01_PD-105224_paridade-rest-mcp/README.md).

## Imagens
Sem prints (back).
