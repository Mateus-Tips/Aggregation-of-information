---
data: 2026-12-07
ticket: PD-105464
ticket_url: https://me.pro.mercadoe.rocks/pd-105464
mr:
  - https://gitlab.miisy.me/devops/helm/plataforma/partner-portal/-/merge_requests/81
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [infra]
---

# Helm liga o Router de eventos como módulo próprio

## Resumo
Liguei `HostConfiguration__Module: EventRouter` no deployment `integration-hub-event-router`, que é o que faz a imagem nova subir só o Router ([PD-104972](../2026-12-07_PD-104972_router-modulo-proprio/README.md)). Junto, Router e Scheduler passaram a mandar métricas pro dataset certo.

## Problema
Sem a chave, a imagem nova sobe o Hub no pod do Router. E o anchor do Hub trazia `integration-hub-api-metrics`, então as métricas do Router e do Scheduler caíam no dataset do Hub.

## Por que
É a parte de infra da separação do Router. Precisava entrar antes do MR do integration-hub.

## Como
- **`integration-hub-event-router`:** nova env `HostConfiguration__Module: EventRouter` e `OpenTelemetryConfiguration__MetricsDataset: integration-hub-event-router-metrics`.
- **`integration-hub-scheduler`:** `OpenTelemetryConfiguration__MetricsDataset: integration-hub-scheduler-metrics`.
- `MeQueueConfiguration__BaseUrl` e `CredentialKey` continuam vindo do anchor e do secret do Hub.
- Probes seguem em `/health/liveness` e `/health/readiness`, que o host do Router responde sem o BasePath.

## Onde
devops/helm/plataforma/partner-portal: `values.yaml` (`integration-hub-event-router`, `integration-hub-scheduler`)

## Resultado / impacto
Mergeado antes do integration-hub!346, como pedia a ordem. A imagem antiga ignora a chave, então subir antes não muda nada.

## Imagens
Sem prints (só Helm).
