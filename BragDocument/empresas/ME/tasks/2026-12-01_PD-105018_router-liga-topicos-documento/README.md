---
data: 2026-12-01
ticket: PD-105018
ticket_url: https://me.pro.mercadoe.rocks/pd-105018
mr:
  - https://gitlab.miisy.me/devops/helm/plataforma/partner-portal/-/merge_requests/77
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [infra]
---

# Router de eventos liga os 24 tópicos de documento do eProc

## Resumo
Liguei no Router de eventos do iPaaS mais 24 consumers de tópicos do eProc. Até aqui, só o `eproc-order-created` estava ligado. Agora esses eventos também caem na fila `pending.executions`.

## Problema
O código do Router já sabia ler os tópicos ([PD-104685](../2026-11-27_PD-104685_router-topicos-documento-eproc/README.md)) e o usuário do Redpanda já tinha a permissão ([PD-105017](../2026-11-30_PD-105017_redpanda-topicos-documento-router/README.md)), mas os consumers não estavam ligados no Helm.

## Por que
É o último passo pra que os eventos de pedido, pré-pedido, contrato, nota fiscal, requisição, cotação, produto, folha de serviço e fornecedor possam disparar fluxos.

## Como
- **`values.yaml`:** 24 blocos `EventRouterConfiguration__Consumers__N`, um por tópico, iguais ao do `eproc-order-created`: group `integration-hub-event-router`, `AutoOffsetReset: Latest` e `MessageLimit: 20`.
- **Tópicos:**
  - created, updated e deleted de pré-pedido, contrato, nota fiscal, requisição, cotação e produto;
  - updated e deleted de pedido;
  - `eproc-frs-created`, `eproc-frs-header-created` e `eproc-frs-header-updated`;
  - `eproc-supplier-deleted`.
- Folha de serviço e fornecedor não têm os três eventos porque o eProc não publica os outros tópicos.
- **Ordem de merge:**
  1. usuário do Redpanda (!38), já com as ACLs no trunk;
  2. deploy do integration-hub !329;
  3. este MR.
- Fora dessa ordem, o pod não sobe.

## Onde
devops/helm/plataforma/partner-portal: `values.yaml` (`integration-hub-event-router`)

## Resultado / impacto
O Router passou de 1 pra 25 tópicos no trunk. Em QA, STG e PROD nada muda, porque o deployment só está ligado no trunk.

O pod continua com o limite de 512Mi de memória, agora com 25 consumers. Depois do deploy, vale acompanhar a memória, principalmente num restart com fila acumulada.

## Imagens
Sem prints (infra).
