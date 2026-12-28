---
data: 2026-12-28
ticket: PD-106741
ticket_url: https://me.pro.mercadoe.rocks/pd-106741
mr:
  - https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/189
projeto: Login Hipster
tipo: tech-debt
camada: [front]
---

# Forçar tar, defu, serialize-javascript e http-proxy-middleware corrigidos no Login Hipster

## Resumo
Forcei por `resolutions` versões corrigidas de `tar`, `defu`, `serialize-javascript` e `http-proxy-middleware` no me-login-hipster, o que fecha a crítica do `tar` (CVE-2026-59873). Nenhum código da aplicação mudou.

## Problema
O Atlas apontava vulnerabilidades em dependências transitivas do Login Hipster, incluindo uma crítica no `tar` (CVE-2026-59873).

## Por que
O projeto migra para Vue 3 / Nuxt 4 em breve, então entrou só o que dá para corrigir com segurança no Nuxt 2. O mesmo ajuste no SSO Hipster é a [PD-106740](../2026-12-23_PD-106740_resolutions-tar-defu-sso-hipster/README.md).

## Como
- **`package.json` (`resolutions`):** `tar` ^8.0.2, `defu` ^6.1.7, `serialize-javascript` ^7.1.6 e `http-proxy-middleware` ^2.0.12.
- **`yarn.lock`:** cada um fica em uma versão só (`tar` 8.1.12, `defu` 6.1.7, `serialize-javascript` 7.1.6, `http-proxy-middleware` 2.0.12) e saem as transitivas antigas que só eles usavam.

## Onde
me-login-hipster: `package.json` e `yarn.lock`

## Resultado / impacto
Das 46 vulnerabilidades npm altas e críticas que o Atlas detalha em produção, sobram 15, contando pelas versões instaladas (o número final sai no scan da imagem nova). O que sobra depende de major do Vue/Nuxt ou não tem correção publicada (`vue-i18n` 8, `postcss` 7, `svgo` 1, `ip`, entre outros) e fica para a migração. `yarn install --frozen-lockfile`, `yarn eslint`, `yarn build`, `yarn test` (417 testes) e `yarn test:e2e` (69 testes) passam. Os testes E2E usam API simulada, então falta validar o login no trunk.

## Imagens
Sem mudança visual: só dependências. Ver o [MR !189](https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/189).
