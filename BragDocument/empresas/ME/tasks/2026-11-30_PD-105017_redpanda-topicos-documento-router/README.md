---
data: 2026-11-30
ticket: PD-105017
ticket_url: https://me.pro.mercadoe.rocks/pd-105017
mr:
  - https://gitlab.miisy.me/devops/helm/data/redpanda/-/merge_requests/38
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [infra]
---

# Router de eventos com leitura nos tópicos de documento do eProc

## Resumo
Liberei para o usuário `integration-hub-event-router` do Redpanda a leitura de 24 tópicos novos: created, updated e deleted dos documentos do eProc. Até aqui ele só lia o `eproc-order-created`. É o primeiro passo pra ligar esses tópicos no Router.

## Problema
O código do Router já sabe ler os tópicos de documento ([PD-104685](../2026-11-27_PD-104685_router-topicos-documento-eproc/README.md)), mas o usuário do Redpanda só tinha permissão no `eproc-order-created`.

## Por que
Sem a permissão no Redpanda, não dá pra ligar os consumers no Helm.

## Como
- **`users.yaml`:** 24 tópicos novos no usuário `integration-hub-event-router`, no mesmo group. Todos já existem no trunk. Os documentos são pedido, pré-pedido, contrato, nota fiscal, requisição, cotação, produto, folha de serviço e fornecedor.
- **Folha de serviço:** entra só com `eproc-frs-created`, `eproc-frs-header-created` e `eproc-frs-header-updated`. Os updated e deleted não existem no trunk nem têm contrato no `ME.Eproc.Contracts` 3.88.0.
- **Fornecedor:** entra só com `eproc-supplier-deleted`. O created e o updated trazem o fornecedor inteiro, e ainda falta decidir qual id vira o documento. Esses dois ficam pra próxima leva, junto com o código.
- A lista foi decidida com o Schneider e ainda vai ser confirmada com o Eric.

## Onde
devops/helm/data/redpanda: `users.yaml`

## Resultado / impacto
O Router tem permissão de leitura nos tópicos de documento.

Próximo passo: o Helm do partner-portal ([PD-105018](https://me.pro.mercadoe.rocks/pd-105018)) liga os consumers. Antes disso, este MR precisa de sync no ArgoCD.

## Imagens
Sem prints (infra).
