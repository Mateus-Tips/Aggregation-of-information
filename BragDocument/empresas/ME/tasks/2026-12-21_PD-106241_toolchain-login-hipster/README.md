---
data: 2026-12-21
ticket: PD-106241
ticket_url: https://me.pro.mercadoe.rocks/pd-106241
mr:
  - https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/187
projeto: Login Hipster
tipo: tech-debt
camada: [front]
---

# Toolchain do Login Hipster na versão mais nova do major

## Resumo
Atualizei Babel, Jest, Playwright, Sass e sass-loader do me-login-hipster para a versão mais nova dentro do major atual. Os alertas do `yarn audit` caíram de 236 para 206.

## Problema
O Nuxt e o Jest continuavam usando o `@babel/core` 7.22.5 antigo, por outras faixas de versão no `yarn.lock`. Babel, Jest, Playwright e Sass tinham alertas mesmo com versão corrigida no mesmo major.

## Por que
Etapa 6 da atualização de dependências do Login Hipster ([PD-105797](https://me.pro.mercadoe.rocks/pd-105797)), depois da [PD-106240](../2026-12-21_PD-106240_minors-transitivos-login-hipster/README.md).

## Como
- **`package.json`:** `@babel/core` 7.22.5 → 7.29.21, `@babel/eslint-parser` 7.22.5 → 7.29.20, `@babel/preset-env` 7.22.5 → 7.29.20, `jest` e `babel-jest` 29.5.0 → 29.7.0, `@playwright/test` 1.64.0 → 1.66.1, `sass` 1.63.6 → 1.109.0, `sass-loader` 10.4.1 → 10.5.2.
- **`yarn.lock`:** todos os pacotes `@babel/*` resolvidos de novo para a versão mais nova do 7.x.
- Nenhum código da aplicação muda.

## Onde
me-login-hipster: `package.json` e `yarn.lock`

## Resultado / impacto
`yarn audit --summary` (low/moderate/high/critical): 36/107/91/2 (236) antes e 24/89/91/2 (206) depois. Nenhum alerta sobra em `@babel/*`, Jest, Playwright ou Sass. `yarn install --frozen-lockfile`, `yarn eslint`, `yarn test` (36 suítes, 413 testes), `yarn build` e `yarn test:e2e` (68 testes) passam. O Sass novo mostra avisos de depreciação no build (API JS antiga do sass-loader 10 e `@import` no `main.scss`); trocar para `@use` e para o sass-loader novo fica para uma etapa com troca de major.

## Relacionada
Próxima etapa: [PD-106242](../2026-12-22_PD-106242_runtime-login-hipster/README.md).

## Imagens
Prints no [MR !187](https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/187): sem mudança visual, só dependências.
