---
data: 2026-12-28
ticket: PD-106697
ticket_url: https://me.pro.mercadoe.rocks/pd-106697
mr:
  - https://gitlab.miisy.me/observability/dashboards/-/merge_requests/194
projeto: Login Hipster
tipo: bug
camada: [infra]
---

# Calcular o p75 dos Web Vitals do Login Hipster por serviço

## Resumo
Os painéis LCP, INP, CLS e TTFB do dashboard do Login Hipster passaram a mostrar o p75 de verdade.

## Problema
A consulta `avg(quantile_over_time(0.75, ...))` calculava o quantil de cada linha do Faro separada e depois tirava a média, então o valor não era o p75.

## Por que
O dashboard do Login Hipster ([MW-91275](../2026-10-27_MW-91275_dashboard-login-hipster/README.md)) mostrava números abaixo do p75 real.

## Como
`files/Identity/login-hipster.json`: nas quatro consultas, `avg(quantile_over_time(0.75, ...))` virou `quantile_over_time(0.75, ...) by (service_name)`. As consultas por `view_name` já estavam certas.

## Onde
Repo observability/dashboards, `files/Identity/login-hipster.json`.

## Resultado / impacto
Comparação no Loki (`app_environment="prod"`, 7 dias), antes e depois: LCP 1780 para 2044 ms, INP 30 para 32 ms, CLS 0,0030 para 0,0033 e TTFB 589 para 726 ms. Os valores sobem porque agora são o p75 real, e nenhum dos quatro muda de faixa de cor. `pytest scripts/tests` (97 testes) e `helm lint` passam. Rollback: reverter o MR.

## Imagens
Sem captura de tela: o layout não muda, só os valores. Ver o [MR !194](https://gitlab.miisy.me/observability/dashboards/-/merge_requests/194).
