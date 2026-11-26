---
data: 2026-11-26
ticket: PD-104684
ticket_url: https://me.pro.mercadoe.rocks/pd-104684
mr:
  - https://gitlab.miisy.me/devops/helm/data/redpanda/-/merge_requests/37
  - https://gitlab.miisy.me/devops/helm/plataforma/partner-portal/-/merge_requests/74
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [infra]
---

# Deployment do Router de eventos do iPaaS no trunk

## Resumo
Criei o deployment `integration-hub-event-router` no Helm e o usuário dele no Redpanda. Ele usa a mesma imagem do `integration-hub-api` e por enquanto está ligado só em trunk. É a parte de infra do Router de eventos do iPaaS ([PD-93825](https://me.pro.mercadoe.rocks/pd-93825)).

## Problema
O consumer do tópico `eproc-order-created` ([PD-104682](../2026-11-26_PD-104682_consumer-eproc-order-created/README.md)) precisava de um deployment próprio e de um usuário no Redpanda pra rodar.

## Por que
O Router roda separado da API, no mesmo formato do `communications-follow-up`: mesma imagem, um deployment por worker, cada um ligado pela sua chave.

## Como
- **Redpanda (!37):** usuário `integration-hub-event-router` no `users.yaml`, com leitura no tópico `eproc-order-created` e no consumer group de mesmo nome. A mudança só acrescenta: não cria tópico e não muda nenhum usuário existente.
- **Helm (!74):**
  - novo alias `integration-hub-event-router` do `mehc` no `Chart.yaml`;
  - o `values.yaml` ganhou a âncora `&integration_hub_env` nas env vars do `integration-hub-api`, e o Router reaproveita as mesmas variáveis, sem duplicar;
  - o Router liga `EventRouterConfiguration__Enabled` e o consumer de `eproc-order-created` com `AutoOffsetReset: Latest`, pra não reler o histórico do tópico no primeiro deploy;
  - Mongo, Elastic e os sealed secrets vêm do `integration-hub-api`, sem banco novo;
  - o Redpanda está ligado só no trunk, com a senha vinda do secret do namespace do Redpanda;
  - `Mcp__Enabled: "false"` no Router, porque a chave de assinatura do MCP é segredo selado só da API.
- **Ordem de deploy:**
  1. usuário no Redpanda (!37);
  2. Helm (!74);
  3. código do consumer (integration-hub !324).

## Onde
devops/helm/data/redpanda (`users.yaml`). devops/helm/plataforma/partner-portal (`Chart.yaml`, `values.yaml`, `values.trunk.yaml`, `values-version.trunk.yaml`).

## Resultado / impacto
O Router de eventos tem deployment próprio no trunk.
- O `integration-hub-api` não muda e continua sem consumer de Kafka.
- O pod do Router também consome a fila `events` do ME Queue, como consumidor concorrente, e cada mensagem é processada uma vez só.
- QA, STG, UAT e PROD entram quando o Router for promovido.

## Imagens
Sem prints (infra).
