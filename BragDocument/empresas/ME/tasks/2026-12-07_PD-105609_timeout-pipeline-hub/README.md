---
data: 2026-12-07
ticket: PD-105609
ticket_url: https://me.pro.mercadoe.rocks/pd-105609
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/351
projeto: Partner Portal (iPaaS)
tipo: bug
camada: [infra]
---

# Timeout da pipeline do integration-hub sobe pra 45 minutos

## Resumo
Os builds da develop do integration-hub estavam abortando no timeout de 30 minutos. Subi o timeout do repo pra 45 minutos e a develop voltou a poder chegar em trunk.

## Problema
Os builds 267 a 270 da develop abortaram no timeout padrão de 30 minutos da pipeline .NET. Desde 04/12 nada da develop chegava em trunk.

## Por que
Os builds que passavam já levavam entre 24 e 29 minutos. Nos últimos, o Build foi de 3 pra 7 min, o Test de 12 pra 17 min e o Prepare Deploy de 2 pra 4 min.

## Como
- **Jenkinsfile:** passa `timeout: 45` pro `me.dotnet.core.pipeline`.
- O default de 30 min da shared-library (`dotnet/core/Pipeline.groovy`) não mudou, porque vale pra todos os projetos .NET.

## Onde
integration-hub: `Jenkinsfile`

## Resultado / impacto
A develop do integration-hub volta a buildar e subir pra trunk.

Ficou pra depois investigar por que o Test ficou mais lento (suíte de integração crescendo ou Mongo do `closurePreEnv`).

## Imagens
Sem prints (só pipeline).
