---
data: 2026-12-29
ticket: PD-106439
ticket_url: https://me.pro.mercadoe.rocks/pd-106439
mr:
  - https://gitlab.miisy.me/meweb/api/graphql-gateway/-/merge_requests/16
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [back]
---

# Atualizar as ferramentas de desenvolvimento do graphql-gateway (Jest 30, ESLint 9 e node --watch)

## Resumo
As devDependencies do graphql-gateway subiram de versão principal: Jest 30, ESLint 9 com o novo formato de configuração e `node --watch` no lugar do nodemon. Nada disso entra na imagem de produção.

## Problema
Jest e ESLint estavam em versões antigas e o nodemon era uma dependência só para reiniciar o servidor em desenvolvimento.

## Por que
Faz parte da atualização de dependências do graphql-gateway (card pai [PD-106435](https://me.pro.mercadoe.rocks/pd-106435)), depois do [Apollo Server 5](../2026-12-28_PD-106438_apollo-server-5-graphql-gateway/README.md). A [PD-106440](https://me.pro.mercadoe.rocks/pd-106440) (carregadores de schema e dotenv, !17) depende deste MR validado no trunk.

## Como
- **Desenvolvimento:** o nodemon sai e o Node reinicia o servidor sozinho com `--watch`, uma dependência a menos.
- **Testes:** Jest 30.
- **Lint:** ESLint 9 com o novo formato de configuração, que também verifica os arquivos `.cjs`.

## Onde
graphql-gateway: `package.json`, `yarn.lock` e a configuração do ESLint (5 arquivos alterados).

## Resultado / impacto
Sem mudança de comportamento em produção. Lint e testes passam (62 de 62), o servidor sobe e responde.

Auditoria: o total foi de 4 para 63 alertas, e os de produção continuam em 1. Os alertas novos são moderados, vêm do Jest 30 e ficam só nas ferramentas de teste. Rollback: reverter o MR. O merge foi feito por Rafael Viegas de Oliveira, com revisão de Aline Kikuchi.

## Imagens
Sem prints: dependências de desenvolvimento e configuração.
