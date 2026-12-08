---
data: 2026-12-07
ticket: PD-105610
ticket_url: https://me.pro.mercadoe.rocks/pd-105610
mr:
  - https://gitlab.miisy.me/devops/helm/plataforma/partner-portal/-/merge_requests/83
projeto: Partner Portal (iPaaS)
tipo: bug
camada: [infra]
---

# Chaves de imagem do Router e do Scheduler em stg, uat e prod

## Resumo
Criei as chaves de imagem do `integration-hub-event-router` e do `integration-hub-scheduler` nos `values-version` de stg, uat e prod. É o pré-requisito pro Jenkinsfile atualizar essas imagens a cada release ([PD-105611](../2026-12-07_PD-105611_tags-router-scheduler-por-ambiente/README.md)).

## Problema
Os `values-version` de stg, uat e prod só tinham a chave de imagem do `integration-hub-api`.

## Por que
O step `argoCD` da shared-library falha com `Invalid yaml path` quando a chave não existe no arquivo. Sem elas, o Jenkinsfile novo quebraria e nem o sync do api rodaria.

## Como
- **`values-version.stg.yaml`:** router e scheduler com `1.12.0-rc`.
- **`values-version.uat.yaml` e `values-version.prod.yaml`:** router e scheduler com `1.11.0`.
- A tag é a mesma do `integration-hub-api` de cada ambiente. QA ficou com o !82 (PD-105235).

## Onde
devops/helm/plataforma/partner-portal: `values-version.stg.yaml`, `values-version.uat.yaml`, `values-version.prod.yaml`

## Resultado / impacto
O MR do Jenkinsfile pôde entrar. Nenhum pod novo sobe, porque nesses ambientes o `deployment` do router e do scheduler continua `false`.

## Imagens
Sem prints (só Helm).
