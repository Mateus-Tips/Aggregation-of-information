---
data: 2026-12-15
ticket: PD-105430
ticket_url: https://me.pro.mercadoe.rocks/pd-105430
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/90
projeto: SSO Hipster
tipo: tech-debt
camada: [front]
---

# Axios e módulo de observabilidade atualizados no SSO Hipster

## Resumo
Subi o `me-nuxt2-observability-module` de 0.2.3 para 0.6.2 e fixei o axios do `meweb-module` na 0.35.x, que corrige as vulnerabilidades conhecidas da 0.21. Sem mudança de código nem de tela.

## Problema
O axios 0.21 que vinha pelo `meweb-module` tinha vulnerabilidades conhecidas, e o módulo de observabilidade estava várias versões atrás.

## Por que
É a etapa 3 da [PD-105342](https://me.pro.mercadoe.rocks/pd-105342), a limpeza de dependências do SSO Hipster. Etapas relacionadas: [PD-105346](../2026-12-03_PD-105346_resolutions-vulnerabilidades-hipster/README.md) e [PD-106047](../2026-12-15_PD-106047_deps-sem-uso-sso-hipster/README.md).

## Como
- **package.json:** `me-nuxt2-observability-module` `^0.2.3` → `^0.6.2` (SDK `me-frontend-observability` 0.15.1 → 0.18.1).
- **resolutions:** axios do `meweb-module` em `^0.35.0` (única cópia instalada agora é a 0.35.0) e `instrumentation-http` do módulo de observabilidade em `^0.223.2`. Removida a de `@opentelemetry/propagator-jaeger`, porque o módulo novo já traz a 2.12.1, sem advisory.
- **yarn.lock:** regenerado, estável após uma segunda instalação.

## Onde
me-sso-hipster: `package.json`, `yarn.lock`

## Resultado / impacto
`yarn audit` (low / moderate / high / critical): develop 34 / 157 / 151 / 2, esta branch 31 / 120 / 121 / 2. Os 2 critical são do `tar` 6, preso pelo Nuxt 2. `yarn eslint`, `yarn test` (84/84) e `yarn build` passam. O `yarn test:e2e` não rodou local: o login local (`auth.setup`) dá timeout também com as deps do `develop`.

Efeitos do SDK novo: o `setUser` não manda mais nome e e-mail por padrão (só o `id`), então o `username` do `observabilityUser.js` deixa de aparecer na telemetria, a não ser que se ligue `captureUserPII`. O SDK também tira a query string das URLs nos spans.

Falta conferir em QA os eventos `app_loaded`, `sso_provider_saved`, `sso_provider_save_failed` e `sso_toggled` do `me-sso-hipster` no Grafana (a observabilidade fica desligada em `development`). Ver a [PD-105433](../2026-12-09_PD-105433_observabilidade-jornada-sso/README.md).

## Imagens
Sem prints (só dependências).
