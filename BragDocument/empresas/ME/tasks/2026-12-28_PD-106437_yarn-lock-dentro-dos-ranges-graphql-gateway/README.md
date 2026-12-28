---
data: 2026-12-28
ticket: PD-106437
ticket_url: https://me.pro.mercadoe.rocks/pd-106437
mr:
  - https://gitlab.miisy.me/meweb/api/graphql-gateway/-/merge_requests/14
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [back]
---

# Atualizar o yarn.lock do graphql-gateway dentro dos ranges atuais

## Resumo
Rodei `yarn upgrade` no graphql-gateway sem mudar nenhum range do `package.json`: o `yarn audit` foi de 433 para 7 alertas.

## Problema
O `yarn.lock` estava com versões antigas, mesmo dentro do que os ranges já aceitam, e acumulava advisories.

## Por que
Etapa 3 da atualização de dependências do graphql-gateway (card pai [PD-106435](https://me.pro.mercadoe.rocks/pd-106435)), depois da [etapa 2](../2026-12-22_PD-106436_limpar-package-json-graphql-gateway/README.md). As majors ficam para as etapas 4 a 6.

## Como
`yarn upgrade` regenerou só o `yarn.lock`. As dependências diretas não trocam de major. Algumas transitivas trocam (`@graphql-tools/utils` 12, `encodeurl` 2, `form-data` 4, `lru-cache` 10), porque os pacotes que as usam passaram a pedir essas versões. Sobem, entre outras: `@apollo/server` 4.7.1 para 4.13.0, `graphql` 16.6.0 para 16.15.0, `express` 4.18.2 para 4.22.3 e `eslint` 8.42.0 para 8.57.1.

## Onde
graphql-gateway: `yarn.lock`.

## Resultado / impacto
`yarn audit --summary`: 433 alertas antes (43 low, 127 moderate, 242 high, 21 critical) e 7 depois (4 moderate, 3 high). Só o que vai para a imagem (`--groups dependencies`): 64 antes e 4 depois. Os que ficam só saem com troca de major (`@apollo/server` 4, `@graphql-tools/utils` 9.2.1, `uuid`, `semver` via `nodemon` 2). Gate: `yarn install --frozen-lockfile`, `yarn eslint` e `yarn test` (4 suítes, 60 testes) ok. O boot e o `docker build` subiram, `{__typename}` e `/healthz` responderam 200. Rollback: reverter o MR.

## Imagens
Sem prints: só dependências.
