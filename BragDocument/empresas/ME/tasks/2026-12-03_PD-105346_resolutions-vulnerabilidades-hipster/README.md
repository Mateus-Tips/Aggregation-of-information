---
data: 2026-12-03
ticket: PD-105346
ticket_url: https://me.pro.mercadoe.rocks/pd-105346
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/79
projeto: Login Hipster
tipo: tech-debt
camada: [front]
---

# `resolutions` pra corrigir dependências transitivas fixadas

## Resumo
Corrigi os pacotes vulneráveis que o me-toolkit, o módulo de observabilidade e o eslint fixam numa versão exata. A correção entrou por `resolutions`, sempre no mesmo major. O `yarn audit` caiu de 363 pra 302 alertas.

## Problema
Esses pacotes não saem atualizando só o lockfile, porque o pacote pai fixa a versão exata.

## Por que
É a segunda etapa da [PD-105342](https://me.pro.mercadoe.rocks/pd-105342). A primeira foi o lockfile ([PD-105343](../2026-12-02_PD-105343_lockfile-vulnerabilidades-hipster/README.md)).

## Como
As `resolutions` no `package.json` forçam a versão só dentro do caminho do pacote pai, sem mexer em outras cópias:
- `express` 4.18.2 pra 4.22.3 e `body-parser` 1.20.2 pra 1.20.9, via me-toolkit. Isso leva junto `path-to-regexp`, `send`, `serve-static`, `cookie` e `qs` corrigidos.
- `@opentelemetry/propagator-jaeger` 2.8.0 pra 2.12.0, via `sdk-node`.
- `semver` 5.5.0 pra 5.7.3, via `@typescript-eslint/typescript-estree`, só em dev.

O `yarn.lock` foi atualizado com essas versões.

## Onde
me-sso-hipster: `package.json` (`resolutions`), `yarn.lock`

## Resultado / impacto
Comparado com a `develop`, o `yarn audit` caiu de 363 pra 302 alertas. Sem mudança visual, com `yarn eslint` e `yarn test` passando.

`form-data` 2.3.3, `qs` 6.10 e `js-yaml` 4.1.0 saíram do escopo, porque vinham do Cypress, que foi removido na [PD-105331](../2026-12-03_PD-105331_playwright-mock-sso-api/README.md).

Os 2 CRITICAL que sobram são do `tar` 6. A correção só existe no major 7, e o Nuxt 2 prende na 6.

## Imagens
Sem prints (sem mudança visual).
