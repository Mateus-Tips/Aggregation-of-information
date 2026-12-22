---
data: 2026-12-22
ticket: PD-106436
ticket_url: https://me.pro.mercadoe.rocks/pd-106436
mr:
  - https://gitlab.miisy.me/meweb/api/graphql-gateway/-/merge_requests/13
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [back]
---

# Limpar o package.json do graphql-gateway

## Resumo
Arrumei o `package.json` do graphql-gateway sem mudar nada em runtime: `eslint` saiu da imagem de produção, saíram dois pacotes sem uso e `express` e `body-parser` passaram a ser declarados.

## Problema
O `eslint` estava em `dependencies` e ia para a imagem. `babel-eslint` e `supertest` não eram usados. O `src/index.js` importa `express` e `body-parser`, mas eles só chegavam como dependências do `@apollo/server` 4.

## Por que
Etapa 2 da atualização de dependências do graphql-gateway (card pai [PD-106435](https://me.pro.mercadoe.rocks/pd-106435)), depois da [etapa 1](../2026-12-21_PD-106441_regra-commit-me-pro-graphql-gateway/README.md). Prepara a Etapa 4 (Apollo 5), que deixa de trazer o express.

## Como
- **`package.json`:** `eslint` vai para `devDependencies`. Removidos `babel-eslint` (descontinuado, o `.eslintrc.cjs` não usa) e `supertest` (nenhum teste importa). Declarados `express` `^4.17.1` e `body-parser` `^1.20.0`, os ranges que já estavam no `yarn.lock`.
- **`yarn.lock`:** só perde as entradas dos pacotes removidos. Nenhuma versão sobe.
- **`tests/package.test.js`:** testes que fixam essas regras.

## Onde
graphql-gateway: `package.json`, `yarn.lock`, `tests/package.test.js`

## Resultado / impacto
Sem efeito em runtime: express 4.18.2 e body-parser 1.20.2, as mesmas de antes. `yarn audit --groups dependencies` (o que vai para a imagem): 96 alertas e 265 pacotes antes, 64 alertas e 183 pacotes depois. Saem `form-data`, `qs` e `formidable`, que vinham do `supertest`. Nenhum advisory novo. `yarn test`: 4 suítes, 60 testes. O build da imagem subiu, `/healthz` e `POST /graphql` responderam 200.

## Imagens
Sem prints: só dependências.
