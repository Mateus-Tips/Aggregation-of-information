---
data: 2026-12-22
ticket: PD-106194
ticket_url: https://me.pro.mercadoe.rocks/pd-106194
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/363
projeto: Partner Portal (iPaaS)
tipo: observabilidade
camada: [back]
---

# Hub conta ativações e execuções de flow por workflow

## Resumo
O integration-hub passou a contar ativações e execuções de flow por workflow (tenant), base do painel de integrações por workflow.

## Problema
Não havia como saber quais workflows usam o iPaaS, com quais documentos e ERPs, e quanto cada um executa.

## Por que
O Eric (PO) pediu essa visão no dashboard do Partner Portal. Este MR é o lado do Hub, do card [PD-106193](https://me.pro.mercadoe.rocks/pd-106193). O painel fica na [PD-106195](../2026-12-28_PD-106195_uso-ipaas-por-workflow-dashboard-partner-portal/README.md), em outro MR no repo de dashboards (!195, mergeado em 2026-12-28).

## Como
- **`integration_flow_activations`:** contador (meter `ME.IntegrationHub.Flows`) somado em `ActivateFlowHandler` depois que o flow é gravado. Labels `flow.tenant_id`, `flow.document_type`, `flow.direction` e `flow.erp`. Documento ou ERP não definido entra como `unknown`.
- **`integration_flow_executions`:** contador somado em `ExecuteFlowHandler` a cada execução, com labels `flow.tenant_id` e `flow.outcome` (`success` ou `error`). Execução de teste também conta. A entrega do teste do portal para os workers não conta, só a execução que o worker faz depois.
- **Testes:** labels dos dois contadores e, nos handlers, ativação registrada só quando o flow é ativado, execução com sucesso, com falha no pipeline e recusada antes de rodar.

## Onde
integration-hub: `ActivateFlowHandler`, `ExecuteFlowHandler` e testes.

## Resultado / impacto
No Prometheus chegam como `integration_flow_activations_total` e `integration_flow_executions_total`, com labels `flow_tenant_id` e assim por diante. Cada pod conta só o que passou por ele, então o painel usa `sum by (...)` com `increase(...)` no período. A ativação conta quem ativou no período, não quantos flows estão ativos agora: suspensão e exclusão não descontam. O painel depende deste MR chegar em stg e prod.

## Imagens
Sem prints: só back-end.
