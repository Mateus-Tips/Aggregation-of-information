---
data: 2026-12-29
ticket: PD-106440
ticket_url: https://me.pro.mercadoe.rocks/pd-106440
mr:
  - https://gitlab.miisy.me/meweb/api/graphql-gateway/-/merge_requests/17
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [back]
---

# Atualizar os carregadores de schema e o dotenv do graphql-gateway

## Resumo
As três bibliotecas de produção que carregam o schema e o arquivo de ambiente subiram de versão principal, sem mudar o comportamento: o schema carregado ficou idêntico.

## Problema
Os carregadores de schema e o dotenv estavam em versões antigas.

## Por que
Faz parte da atualização de dependências do graphql-gateway (card pai [PD-106435](https://me.pro.mercadoe.rocks/pd-106435)), depois do [Apollo Server 5](../2026-12-28_PD-106438_apollo-server-5-graphql-gateway/README.md) e das [ferramentas de desenvolvimento](../2026-12-29_PD-106439_majors-devdependencies-graphql-gateway/README.md). O MR dependia do !16 validado no trunk.

## Como
- **Schema:** novas versões dos carregadores, compatíveis com o Node usado na imagem.
- **Configuração:** dotenv 17 em modo silencioso, para não mudar o que sai no log.

## Onde
graphql-gateway: dependências e carregamento da configuração.

## Resultado / impacto
Sem mudança de comportamento. Lint e 62 de 62 testes passam, o schema ficou igual antes e depois e o servidor responde. A imagem Docker só é montada no pipeline.

Auditoria: total de 63 alertas e produção em 1, sem mudança. Rollback: reverter o MR. O merge foi feito por Rafael Viegas de Oliveira.

## Imagens
Sem prints: dependências de produção e configuração.
