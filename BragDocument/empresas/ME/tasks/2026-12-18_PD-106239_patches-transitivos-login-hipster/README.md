---
data: 2026-12-18
ticket: PD-106239
ticket_url: https://me.pro.mercadoe.rocks/pd-106239
mr:
  - https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/180
projeto: Login Hipster
tipo: tech-debt
camada: [front]
---

# Patches transitivos dentro da faixa no Login Hipster

## Resumo
Atualizei só o `yarn.lock` do me-login-hipster para as versões corrigidas que já cabem na faixa dos pacotes pais. Os alertas do `yarn audit` caíram de 320 para 272.

## Problema
Dependências transitivas (defu, http-proxy-middleware, follow-redirects, micromatch, bn.js, word-wrap, yaml, on-headers, serve-static, protobufjs, entre outras) estavam em versões com advisories, mesmo havendo versão corrigida dentro da faixa declarada pelo pacote pai.

## Por que
Etapa 4 da atualização de dependências do Login Hipster ([PD-105797](https://me.pro.mercadoe.rocks/pd-105797)), depois da [PD-105798](../2026-12-10_PD-105798_lockfile-vulnerabilidades-login-hipster/README.md), da [PD-106045](../2026-12-15_PD-106045_minimatch-tmp-login-hipster/README.md) e da [PD-106046](../2026-12-15_PD-106046_axios-login-hipster/README.md).

## Como
- **`yarn.lock`:** removi só as entradas dos pacotes do escopo e rodei `yarn install` (yarn 1.22.22), para cada um ir à maior versão da sua faixa sem arrastar o resto.
- **Versões:** defu 6.1.2 → 6.1.7, http-proxy-middleware 2.0.10 → 2.0.12, follow-redirects 1.15.2 → 1.16.3, micromatch 4.0.5 → 4.0.8, bn.js 4.12.0 → 4.12.5 e 5.2.1 → 5.2.5, word-wrap 1.2.3 → 1.2.5, yaml 1.10.2 → 1.10.3, on-headers 1.0.2 → 1.1.0, serve-static 1.15.0 → 1.16.3, @tootallnate/once 2.0.0 → 2.0.1, protobufjs 7.6.5 → 7.6.6, ip 1.1.8 → 1.1.9, tar 6.1.15 → 6.2.1.
- **Efeito colateral:** as cópias antigas de send 0.18.0, http-errors 2.0.0 e statuses 2.0.1, que só o serve-static 1.15.0 usava, saíram do lockfile.
- **`package.json`:** igual, sem `resolutions` novas.

## Onde
me-login-hipster: `yarn.lock`

## Resultado / impacto
`yarn audit --summary` (low/moderate/high/critical): 49/174/95/2 (320) antes e 38/141/91/2 (272) depois. `yarn install --frozen-lockfile`, `yarn eslint`, `yarn test` (36 suítes, 411 testes) e `yarn build` passam. Sem mudança visual.

ip e tar só corrigem parte dos alertas: o resto pede tar 7 e ip 2, que dependem de sair do Nuxt 2. Ainda aparecem defu 5.0.1, http-proxy-middleware 1.3.1 e micromatch 3.1.10, de cópias antigas que outros pacotes pedem em faixa própria.

## Imagens
Sem prints (sem mudança visual).
