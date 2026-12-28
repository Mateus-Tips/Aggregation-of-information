---
data: 2026-12-28
ticket: PD-106438
ticket_url: https://me.pro.mercadoe.rocks/pd-106438
mr:
  - https://gitlab.miisy.me/meweb/api/graphql-gateway/-/merge_requests/15
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [back]
---

# Atualizar o Apollo Server do graphql-gateway para a versão 5

## Resumo
O graphql-gateway passou do Apollo Server 4 para o 5 (`@apollo/server` ^5.5.5), com a integração do express 4 em `@as-integrations/express4` ^1.1.2. Schema, queries e `introspection: true` não mudam.

## Problema
O Apollo Server 4 saiu de suporte.

## Por que
Faz parte da atualização de dependências do graphql-gateway (card pai [PD-106435](https://me.pro.mercadoe.rocks/pd-106435)), em cima do [yarn.lock dentro dos ranges](../2026-12-28_PD-106437_yarn-lock-dentro-dos-ranges-graphql-gateway/README.md), que deixou o `@apollo/server` 4 como um dos alertas que só saem com troca de major.

## Como
Troca da dependência e de um import. Testes novos para o 400 de variável inválida e para a proteção CSRF (continua 400).

## Onde
graphql-gateway: `package.json`, `yarn.lock` e o import do servidor.

## Resultado / impacto
**Mudança de comportamento:** query com variável inválida (por exemplo `null` em variável obrigatória) passa a responder HTTP 400 em vez de 200. O corpo continua com `errors[].extensions.code = BAD_USER_INPUT`. O MR pede conferir antes de promover se algum consumidor trata só o status 200 e lê o erro do corpo.

`yarn audit --summary`: 7 alertas antes (3 high, 4 moderate, 4 em produção) e 4 depois (2 high, 2 moderate, 1 em produção). O que resta em produção é 1 high em `@graphql-tools/utils` (mergeDeep), que vem do próprio Apollo; risco baixo segundo o MR, porque o gateway não faz merge de entrada do usuário.

Validação: `yarn install --frozen-lockfile`, `yarn eslint` e `yarn test` (62 de 62, incluindo a introspecção com `NODE_ENV=production`). Servidor sobe, `/healthz` e `{__typename}` respondem 200. A imagem Docker não foi montada localmente, ficou para o pipeline. Rollback: reverter o MR. O merge foi feito por Rafael Viegas de Oliveira, com revisão de Aline Kikuchi.

## Imagens
Sem prints: dependências e um import.
