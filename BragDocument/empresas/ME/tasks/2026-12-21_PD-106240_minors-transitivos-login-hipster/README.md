---
data: 2026-12-21
ticket: PD-106240
ticket_url: https://me.pro.mercadoe.rocks/pd-106240
mr:
  - https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/183
projeto: Login Hipster
tipo: tech-debt
camada: [front]
---

# Minors transitivos vulneráveis no lockfile do Login Hipster

## Resumo
Atualizei só o `yarn.lock` do me-login-hipster para a versão mais nova dentro da faixa de cinco dependências transitivas com alertas. Os alertas do `yarn audit` caíram de 272 para 236.

## Problema
`qs`, `ajv`, `terser`, `colord` e `postcss-selector-parser` estavam em versões com 36 alertas, mesmo com versão corrigida dentro da faixa que o pacote pai aceita.

## Por que
Etapa 5 da atualização de dependências do Login Hipster ([PD-105797](https://me.pro.mercadoe.rocks/pd-105797)), depois da [PD-106239](../2026-12-18_PD-106239_patches-transitivos-login-hipster/README.md).

## Como
- **`yarn.lock`:** qs 6.11.2 → 6.17.2 e 6.16.2 → 6.16.3, ajv 6.12.6 → 6.15.0 e 8.12.0 → 8.20.0, terser 4.8.1 → 4.8.2 e 5.31.1 / 5.18.1 → 5.51.4 (uma entrada só), colord 2.9.3 → 2.14.1, postcss-selector-parser 6.0.13 → 6.1.6.
- **Efeitos colaterais:** entram `acorn` 8.19.2 e `fast-uri` 3.1.9, sai `cssesc`.
- **`package.json`:** igual, sem `resolutions`.

## Onde
me-login-hipster: `yarn.lock`

## Resultado / impacto
`yarn audit --summary` (low/moderate/high/critical): 38/141/91/2 (272) antes e 36/107/91/2 (236) depois. Os cinco pacotes não têm mais alertas. `yarn install --frozen-lockfile`, `yarn eslint`, `yarn test` (36 suítes, 413 testes) e `yarn build` passam. Login, cadastro e recuperação de senha sem diferença visual.

## Imagens
Prints no [MR !183](https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/183): sem diferença visual.
