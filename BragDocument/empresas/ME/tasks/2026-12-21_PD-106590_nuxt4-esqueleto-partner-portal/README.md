---
data: 2026-12-21
ticket: PD-106590
ticket_url: https://me.pro.mercadoe.rocks/pd-106590
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/620
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front, infra]
---

# Esqueleto Nuxt 4, pipeline e runtime config do Partner Portal

## Resumo
Troquei o esqueleto Nuxt 2 do partner-portal pelo do Nuxt 4: dependências, `nuxt.config.js`, Vitest, ESLint 9, Dockerfile com `.output` do Nitro e `/healthz`. É a etapa 1 da migração Nuxt 4 / Vue 3.

## Problema
O Partner Portal roda em Nuxt 2 / Vue 2, que não recebe mais atualização. Os alertas de `yarn audit` que sobram vêm dele e só saem com upgrade de major.

## Por que
Primeira etapa da migração Nuxt 4 / Vue 3 ([PD-106589](https://me.pro.mercadoe.rocks/pd-106589)). O MR entrou na branch `feature/PD-106589`, não na develop. A próxima é a [PD-106591](../2026-12-21_PD-106591_bff-express-dentro-do-nitro/README.md). Incorpora também a higiene de credenciais do !582.

## Como
- **package.json:** saem Nuxt 2, `@nuxtjs/*`, me-toolkit, Jest e `me-nuxt2-observability-module`. Entram Nuxt 4, Vue 3.5, Nuxt UI 4, `eds-next`, Tailwind 4, Pinia, vue-i18n 11, axios 1, `jose`, Vitest, happy-dom, `@vue/test-utils` 2 e `me-nuxt-observability-module`. `resolutions` fica só com `tar ^8.0.2`.
- **nuxt.config.js:** `srcDir: 'src/'`, `ssr: false`, porta 8080, 4 módulos, `observability.serviceName: 'me-partner-portal'`, `runtimeConfig.public` com as chaves que o helm preenche por `NUXT_PUBLIC_*`, `spaLoadingTemplate` e `titleTemplate` `%s | Partner Portal`.
- **Vitest:** happy-dom, aliases `~` e `@`, junit e coverage nos caminhos que o Jenkins e o Sonar leem. `@jest/globals` aponta para um shim com os globals do Vitest. 5 specs de utils ajustados.
- **ESLint:** flat config (`eslint.config.mjs`) com as mesmas regras de hoje.
- **Docker e pipeline:** o `Dockerfile` copia só o `.output` e roda `.output/server/index.mjs`. Jenkinsfile com `sonarSources: 'src,server'` e, até a etapa 7, teste e coverage só nos specs já portados e `nuxt prepare` no lugar do build. `server/routes/healthz.get.js` devolve `healthy` para os probes do helm.
- **Credenciais (!582):** `.dockerignore` sem `.npmrc`, `.env*` e `tests/e2e/.auth`, usernames vazios no `.env.example` e o `credentials.spec.js` portado para Vitest.
- **Node:** `.nvmrc` em 24.22.3.

## Onde
partner-portal: `package.json`, `nuxt.config.js`, `vitest.config.js`, `eslint.config.mjs`, `Dockerfile`, `Jenkinsfile`, `server/routes/healthz.get.js`, docs.

## Resultado / impacto
Etapa sem tela. `yarn lint` com 0 erros. Vitest em `tests/unit/utils` e `tests/unit/repository`: 131 arquivos, 2334 testes passando. `yarn audit --level high`: 5 vulnerabilidades, todas Moderate. Container buildado dentro da `node-24-build` responde `/healthz` 200. O app ainda não abre: os `.vue` e plugins Vue 2 são portados nas etapas 2 a 7, e o `yarn build` falha só neles. A suíte inteira tem 200 arquivos falhando pelo mesmo motivo.

## Imagens
Sem prints: sem mudança visual.
