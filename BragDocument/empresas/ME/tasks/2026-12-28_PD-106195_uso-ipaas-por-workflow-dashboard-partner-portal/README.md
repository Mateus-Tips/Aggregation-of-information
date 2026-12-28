---
data: 2026-12-28
ticket: PD-106195
ticket_url: https://me.pro.mercadoe.rocks/pd-106195
mr:
  - https://gitlab.miisy.me/observability/dashboards/-/merge_requests/195
projeto: Partner Portal (iPaaS)
tipo: observabilidade
camada: [infra]
---

# Seção "Uso do iPaaS por workflow" no dashboard do Partner Portal

## Resumo
O dashboard Partner Portal ganhou uma seção que mostra quais workflows têm integração no iPaaS, com ERP, documento, direção e status, e quanto cada um executa.

## Problema
Não havia no Grafana uma visão de quais workflows usam o iPaaS e quanto executam.

## Por que
É o painel da visão pedida pelo Eric (PO). O lado do Hub, que gera as métricas, é a [PD-106194](../2026-12-22_PD-106194_metricas-flows-por-tenant-integration-hub/README.md).

## Como
`files/Partner Portal/frontend-wizard.json`:
- **Números do topo:** workflows com integração, workflows que executaram, total de execuções e taxa de erro.
- **Workflows por ERP:** clicar na barra filtra a tabela por aquele ERP.
- **Integrações por workflow:** ERP, documento, direção, status e quantidade.
- **Execuções:** por workflow e ao longo do tempo, com sucesso e erro.
- **Variável `erp`:** filtro novo no topo.
- **Variável oculta `legacy_flows`:** a métrica do Hub só conta a partir do deploy, então as 117 integrações que já existiam em stg (32 workflows) entram como lista fixa, tirada de uma consulta única no Mongo. Fica em um lugar só e os painéis reaproveitam.
- Os painéis das seções abaixo só mudaram de posição.

## Onde
Repo observability/dashboards, dashboard Partner Portal (`partner-portal-finops`).

## Resultado / impacto
Os números do topo, o gráfico por ERP e a tabela de integrações aparecem com as 117 integrações antigas assim que o dashboard é publicado. As integrações novas e as execuções só aparecem com a v1.14.1 do Integration Hub no ambiente. Dos 32 workflows, 7 têm integração ativa; rascunhos contam no total e os sem ERP escolhido aparecem como `unknown`. A lista fixa aparece em qualquer período e não acompanha suspensão ou exclusão feita depois. Hoje o Hub só identifica `sap` e `protheus`; ativações novas de TOTVS e Oracle aparecem como `other`. A consulta do gráfico por ERP foi conferida no Mimir contra o resultado do Mongo.

## Imagens
Prints no [MR !195](https://gitlab.miisy.me/observability/dashboards/-/merge_requests/195), seção Evidências (stg, últimos 7 dias, números do topo, gráfico por ERP e tabela).
