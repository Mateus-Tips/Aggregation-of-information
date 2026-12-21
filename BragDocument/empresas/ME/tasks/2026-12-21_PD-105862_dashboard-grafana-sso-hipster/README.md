---
data: 2026-12-21
ticket: PD-105862
ticket_url: https://me.pro.mercadoe.rocks/pd-105862
mr:
  - https://gitlab.miisy.me/observability/dashboards/-/merge_requests/193
projeto: SSO Hipster
tipo: observabilidade
camada: [infra]
---

# Dashboard do SSO Hipster no Grafana

## Resumo
Criei o dashboard SSO Hipster no repo de dashboards, com jornada do usuário, golden signals e Web Vitals. O me-sso-hipster !89, que trazia a primeira versão, tinha sido fechado sem merge.

## Problema
O SSO Hipster não tinha dashboard no Grafana para acompanhar os eventos do Faro, a saúde das chamadas à SSO API e os Web Vitals.

## Por que
Dar visibilidade da jornada do SSO, que ganhou observabilidade na [PD-105433](../2026-12-09_PD-105433_observabilidade-jornada-sso/README.md).

## Como
- **`files/Identity/sso-hipster.json`** (uid `me-sso-hipster`), no mesmo esquema do Partner Portal, em três seções:
  - Jornada do Usuário: sessões, providers salvos (SAML ou OpenID), SSO ativado e desativado, pelos eventos do Faro (Loki).
  - Saúde (Golden Signals): volume, latência p95 e erros HTTP das chamadas à SSO API, service graph, tabela de traces (Tempo) e exceptions do navegador.
  - Performance (Web Vitals): LCP, INP, CLS e TTFB no p75.
- As queries filtram por `service_name="me-sso-hipster"`. O filtro Ambiente é múltiplo, com All.
- **Mesmo MR, para o repo ficar igual ao Grafana:** título do `frontend-wizard.json` do Partner Portal vira "Partner Portal", entra o `integration-hub-api-mapping.json`, e o `login-hipster.json` vai de `files/Login Hipster` para `files/Identity`.

## Onde
observability/dashboards: `files/Identity/sso-hipster.json`, `files/Partner Portal/`, `files/Identity/login-hipster.json`

## Resultado / impacto
`validate_dashboards.py` sem violação nos arquivos do MR e `pytest scripts/tests/` com 97 testes passando. Limites: status e latência vêm do Resource Timing do navegador, então chamada com status `0` (falha de CORS) ou `unknown` não entra na contagem de erros HTTP, e a busca do Tempo vai até 48 horas.

## Imagens
Prints do dashboard (48h, todos os ambientes) no [MR !193](https://gitlab.miisy.me/observability/dashboards/-/merge_requests/193).
