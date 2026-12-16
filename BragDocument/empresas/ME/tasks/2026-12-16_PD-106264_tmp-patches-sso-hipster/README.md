---
data: 2026-12-16
ticket: PD-106264
ticket_url: https://me.pro.mercadoe.rocks/pd-106264
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/92
projeto: SSO Hipster
tipo: tech-debt
camada: [front]
---

# Patch do `tmp` e patches de libs internas no SSO Hipster

## Resumo
Forcei o `tmp` 0.2.x no me-sso-hipster, que fecha o alerta HIGH do `tmp` 0.0.33, e subi os patches das libs internas e de duas ferramentas de dev. Sem mudança de código nem de tela.

## Problema
O `tmp` 0.0.33 vinha de `nuxt` > `@nuxt/telemetry` > `inquirer` > `external-editor` e gerava alerta no `yarn audit`. O `meweb-header` também deixava uma cópia separada do `meweb-module` e do `me-toolkit` no lockfile.

## Por que
É a etapa 5 da [PD-105342](https://me.pro.mercadoe.rocks/pd-105342). A etapa anterior foi a [PD-106047](../2026-12-15_PD-106047_deps-sem-uso-sso-hipster/README.md). O mesmo ajuste do `tmp` foi feito no me-login-hipster ([PD-106045](../2026-12-15_PD-106045_minimatch-tmp-login-hipster/README.md)).

## Como
- **resolutions:** `**/external-editor/tmp` → `^0.2.6` (instala a 0.2.7).
- **Libs internas:** `meweb-module` `^2.30.125` → `^2.30.126` e `me-toolkit` `2.140.1` → `2.140.2` (continua exata). O lockfile ficou com uma cópia só de cada.
- **Dev:** `@playwright/test` `^1.60.0` → `^1.66.0` e `@babel/eslint-parser` `^7.15.0` → `^7.29.20`.

## Onde
me-sso-hipster: `package.json`, `yarn.lock`

## Resultado / impacto
`yarn audit` (total): develop 322, esta branch 320. Saíram os dois alertas do `tmp`. Os demais seguem presos a versões maiores, fora do escopo (sem major e sem sair do Nuxt 2 / Vue 2). `yarn install --frozen-lockfile`, `yarn eslint`, `yarn test` (84/84), `yarn build` e `yarn test:e2e` (32/32) passam.

## Imagens
Sem prints: sem mudança visual.
