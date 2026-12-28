---
data: 2026-12-23
ticket: PD-106740
ticket_url: https://me.pro.mercadoe.rocks/pd-106740
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/97
projeto: SSO Hipster
tipo: tech-debt
camada: [front]
---

# Forçar tar, defu, serialize-javascript e http-proxy-middleware corrigidos no SSO Hipster

## Resumo
Forcei por `resolutions` versões corrigidas de `tar`, `defu`, `serialize-javascript` e `http-proxy-middleware` no me-sso-hipster, o que fecha a crítica do `tar` (CVE-2026-59873). Nenhum código da aplicação mudou.

## Problema
O Atlas apontava vulnerabilidades em dependências transitivas do SSO Hipster, incluindo uma crítica no `tar` (CVE-2026-59873) com prazo vencido.

## Por que
É a etapa 6 da [PD-105342](https://me.pro.mercadoe.rocks/pd-105342), a limpeza de dependências do SSO Hipster. A etapa anterior foi a [PD-106264](../2026-12-16_PD-106264_tmp-patches-sso-hipster/README.md). O mesmo ajuste no Login Hipster é a [PD-106741](../2026-12-28_PD-106741_resolutions-tar-defu-login-hipster/README.md) (me-login-hipster !189, mergeado em 2026-12-28). O projeto migra para Vue 3 / Nuxt 4 em breve, então entrou só o que dá para corrigir com segurança no Nuxt 2.

## Como
- **`package.json` (`resolutions`):** `tar` ^8.0.2, `defu` ^6.1.7, `serialize-javascript` ^7.1.6 e `http-proxy-middleware` ^2.0.12.
- **`yarn.lock`:** cada um fica em uma versão só (`tar` 8.1.12, `defu` 6.1.7, `serialize-javascript` 7.1.6, `http-proxy-middleware` 2.0.12) e saem as transitivas antigas que só eles usavam.

## Onde
me-sso-hipster: `package.json` e `yarn.lock`

## Resultado / impacto
Das 46 vulnerabilidades npm altas e críticas que o Atlas detalha em produção, sobram 18, contando pelas versões instaladas (o número final sai no scan da imagem nova). O que sobra depende de major do Vue/Nuxt ou não tem correção publicada (`vue-i18n` 8, `postcss` 7, `svgo` 1, `ip`, entre outros) e fica para a migração. `yarn install --frozen-lockfile`, `yarn eslint`, `yarn build`, `yarn test` (84 testes) e `yarn test:e2e` (32 testes) passam. Os testes E2E usam API simulada, então falta validar login e SSO no trunk.

## Imagens
Sem mudança visual: só dependências. Ver o [MR !97](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/97).
