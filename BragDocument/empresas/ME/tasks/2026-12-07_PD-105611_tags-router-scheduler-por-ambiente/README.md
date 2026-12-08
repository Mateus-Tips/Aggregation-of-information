---
data: 2026-12-07
ticket: PD-105611
ticket_url: https://me.pro.mercadoe.rocks/pd-105611
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/352
projeto: Partner Portal (iPaaS)
tipo: bug
camada: [infra]
---

# Release atualiza a imagem do Router e do Scheduler em todo ambiente

## Resumo
O Jenkinsfile do integration-hub passou a atualizar as tags do `integration-hub-event-router` e do `integration-hub-scheduler` em qa, stg, uat e prod, junto com a do `integration-hub-api`.

## Problema
Em qa, stg, uat e prod, o Jenkinsfile só atualizava a tag do `integration-hub-api`. O event-router e o scheduler, que usam a mesma imagem, ficavam parados na tag inicial a cada release.

## Por que
Sem isso, uma release chegava no Hub mas não no Router nem no Scheduler, como a separação do Router em módulo próprio ([PD-104972](../2026-12-07_PD-104972_router-modulo-proprio/README.md)).

## Como
- **Jenkinsfile:** entradas `argoCD` pra `integration-hub-event-router.image.tag` e `integration-hub-scheduler.image.tag` em qa, stg, uat e prod, no mesmo formato do communication-follow-up-api.
- **Ordem de merge:** o step `argoCD` falha com `Invalid yaml path` quando a chave não existe no `values-version`, e aí nem o sync do api roda. Por isso o MR só entrou depois do Helm: `devops/helm/plataforma/partner-portal!82` (PD-105235, chaves em qa) e `!83` ([PD-105610](../2026-12-07_PD-105610_helm-tags-router-scheduler/README.md), chaves em stg, uat e prod).

## Onde
integration-hub: `Jenkinsfile`

## Resultado / impacto
Cada release passa a subir a mesma imagem nos três deployments do integration-hub em todos os ambientes.

## Imagens
Sem prints (só pipeline).
