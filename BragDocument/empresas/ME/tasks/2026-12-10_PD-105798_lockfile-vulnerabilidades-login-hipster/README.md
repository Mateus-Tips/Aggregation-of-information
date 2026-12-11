---
data: 2026-12-10
ticket: PD-105798
ticket_url: https://me.pro.mercadoe.rocks/pd-105798
mr:
  - https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/176
projeto: Login Hipster
tipo: tech-debt
camada: [front]
---

# Lockfile atualizado e deps sem uso removidas no Login Hipster

## Resumo
Corrigi as vulnerabilidades do me-login-hipster que saem só atualizando o lockfile, sem trocar major de nada e sem mexer em `nuxt`/`vue`. O `yarn audit` caiu de 1035 pra 358 alertas, e de 47 pra 2 critical.

## Problema
O `yarn audit` da develop acusava 1035 alertas: 47 critical e 546 high.

## Por que
É a etapa 1 da [PD-105797](https://me.pro.mercadoe.rocks/pd-105797), no mesmo caminho que já foi feito no SSO Hipster ([PD-105343](../2026-12-02_PD-105343_lockfile-vulnerabilidades-hipster/README.md)): tirar primeiro o que dá pra corrigir sem risco, dentro das faixas que os pacotes já declaram.

## Como
- **`package.json`:** saíram `lodash`, `babel-eslint` e `@mercadoeletronico/eslint-config`, sem uso em `src/`, `tests/` nem nas configs (o parser do ESLint já é o `@babel/eslint-parser`).
- **`yarn.lock`:** as entradas vulneráveis foram resolvidas de novo pra maior versão dentro da faixa do pai. Entre elas estão `@babel/traverse`, cross-spawn, pbkdf2, sha.js, elliptic, express, path-to-regexp, semver, braces, ws, postcss, dompurify, form-data e `@grpc/grpc-js`.
- **`me-nuxt2-observability-module`:** foi pra 0.6.2, dentro do `^0.6.0`.
- Sem `resolutions` novas; a do `me-toolkit` 2.79.0 ficou igual.

## Onde
me-login-hipster: `yarn.lock`, `package.json`

## Resultado / impacto
De 1035 pra 358 alertas, de 47 pra 2 critical e de 546 pra 122 high, sem mudança de comportamento nem visual. `yarn eslint`, `yarn test` (411 testes) e `yarn build` passam.

Os 2 critical que sobraram são do `tar` 6.1.15, que vem do Nuxt 2 e só sai com a migração. Os high restantes vêm de pacotes presos na major pelo Nuxt 2 / Vue 2 (`postcss` 7, `vue-i18n` 8, `axios` 0.21 do `@nuxtjs/axios`, `serialize-javascript`, `webpack-dev-middleware` 5 etc.) e ficam pras próximas etapas.

## Imagens
Sem prints (sem mudança visual).
