---
data: 2026-12-07
ticket: PD-105558
ticket_url: https://me.pro.mercadoe.rocks/pd-105558
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/572
projeto: Partner Portal (iPaaS)
tipo: bug
camada: [front]
---

# Ícone dos KPIs do Dashboard mantém a cor com valor 0

## Resumo
Nos KPIs do Dashboard, o ícone voltou a ficar sempre na cor do KPI. Só o número fica neutro quando o valor é 0.

## Problema
Desde a [PD-93612](../2026-11-26_PD-93612_dashboard-ux-header-assistente/README.md) (!554), os KPIs Taxa de sucesso, Falhas e Esgotadas ficavam com o ícone azul quando o valor era 0. A mesma classe pintava o ícone e o número.

## Por que
O zero em cor neutra era pra ser só no número. O ícone identifica o KPI e não devia perder a cor.

## Como
- **Mapper (`mapActivitiesStatsToDashboard`):** o tom de cada KPI volta a ser fixo (`success`, `danger`, `warning`) e entra a flag `muted` quando o valor é 0, no lugar do `toneWhenNonZero`.
- **`DashboardKpiRow`:** aplica a classe `muted` no card, que deixa só o número na cor neutra.
- **Testes:** specs do mapper e do componente cobrem tom e `muted` com valor 0 e maior que 0.

## Onde
partner-portal: Dashboard (`mapActivitiesStatsToDashboard`, `DashboardKpiRow`)

## Resultado / impacto
Com valor 0, cada KPI segue reconhecível pela cor do ícone. Com valor maior que 0, nada muda.

## Imagens
Valores 0: ícones na cor do tom, número neutro
![01-zero](01-zero.png)

Valores maiores que 0: ícone e número na cor do tom
![02-nonzero](02-nonzero.png)
