---
data: 2026-12-15
ticket: PD-106047
ticket_url: https://me.pro.mercadoe.rocks/pd-106047
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/91
projeto: SSO Hipster
tipo: tech-debt
camada: [front]
---

# Dependências sem uso removidas e patches de baixo risco no SSO Hipster

## Resumo
Tirei do me-sso-hipster as dependências de lint que não eram usadas e subi patches de baixo risco (toolkit, meweb-module, sass e ferramentas de build e teste). Sem mudança de código de tela.

## Problema
O `yarn audit` do projeto ainda tinha alertas vindos de pacotes que ninguém usava, como o `flatted` 2 (high), que entrava pelo `@typescript-eslint/typescript-estree`.

## Por que
É a etapa 4 da [PD-105342](https://me.pro.mercadoe.rocks/pd-105342). As etapas anteriores foram a [PD-105343](../2026-12-02_PD-105343_lockfile-vulnerabilidades-hipster/README.md) e a [PD-105346](../2026-12-03_PD-105346_resolutions-vulnerabilidades-hipster/README.md).

## Como
- **Removidos:** `@mercadoeletronico/me-eslint-module` (e a entrada em `modules` do `nuxt.config.js`) e `babel-eslint`. O lint já roda com `@babel/eslint-parser` pelo `.eslintrc.js`. Saiu a `resolution` de `semver` do `typescript-estree`, que não existe mais na árvore.
- **meweb-module e toolkit:** `meweb-module` `^2.30.117` → `^2.30.125` e `me-toolkit` `2.140.0` → `2.140.1`, juntos. O lockfile ficou com uma cópia só de cada.
- **sass:** `1.63.6` → `1.109.0` (mesmo major) e `sass-loader` `^9.0.2` → `^10.5.2`, o último 10.x, porque o 11 pede webpack 5.
- **Ferramentas:** `cross-env` `^7.0.2` → `^10.1.0` e `jest-junit` `^12.2.0` → `^17.0.0` (ambos pedem Node 20+, o CI usa Node 24).

## Onde
me-sso-hipster: `package.json`, `yarn.lock`, `nuxt.config.js`

## Resultado / impacto
`yarn audit` (low / moderate / high / critical): develop 34 / 157 / 151 / 2, esta branch 33 / 156 / 148 / 2. Os 2 critical são do `tar` 6, preso pelo Nuxt 2. `yarn eslint`, `yarn test` (84/84) e `yarn build` passam.

O sass novo mostra avisos de depreciação no build (`legacy-js-api` do sass-loader 10 e `@import` no `src/assets/main.scss`). Não quebram nada, mas vão precisar de ajuste no sass 2.0/3.0. Sem mudança visual esperada pela comparação do CSS gerado, mas a tela não foi conferida no navegador.

## Imagens
Sem prints: o login local contra o backend não completa no ambiente do dev, então a tela fica pra conferir em QA.
