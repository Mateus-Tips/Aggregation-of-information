---
data: 2026-11-26
ticket: PD-104683
ticket_url: https://me.pro.mercadoe.rocks/pd-104683
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/325
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [back]
---

# Mensagem única da fila `pending.executions`

## Resumo
Criei a mensagem da fila `pending.executions` do ME Queue num formato só, que o Router de eventos e o Schedule do iPaaS vão publicar e o Event Worker vai consumir. A chave de idempotência é montada dentro da classe, então ninguém escreve esse formato na mão.

## Problema
O Router e o Schedule vão publicar na mesma fila. Sem um contrato único, cada um montaria a mensagem e a chave de idempotência do seu jeito.

## Por que
O Event Worker consome um formato só, e a deduplicação do ME Queue depende de a chave ser sempre igual pra mesma execução.

## Como
- **`PendingExecutionMessage`** (no Domain do Hub): `Version`, `Source`, `TenantId`, `FlowId`, `DocumentType`, `Operation`, `DocumentId`, `OccurredAt`, `IdempotencyKey` e `Payload`.
- **`ForEvent` (Router):** sem `FlowId` e sem `Payload`, porque o Event Worker escolhe o flow e busca o documento. A chave é `event:<eventId>:<documentId>`.
- **`ForSchedule` (Schedule):** com `FlowId` e o registro do ERP em `Payload`. A chave é `schedule:<flowId>:<occurredAt>:<operation>:<documentId>`, no mesmo formato da fila `schedules`. Com isso, o mesmo documento roda de novo na execução seguinte e a deduplicação só pega a repetição da mesma execução (combinado com o Eliseu).
- **Validação:**
  - tenant maior que zero e campos obrigatórios preenchidos;
  - `occurredAt` em UTC;
  - `eventId` obrigatório no evento;
  - `flowId` não pode ser vazio no schedule.
  - Assim nunca sai uma chave vazia como `event::<doc>`.
- **Enum `MessageSource`:** começa em 1 e vai como texto no JSON. Um JSON sem `Source` não vira `event` em silêncio.
- **`Payload`:** guarda uma cópia do JSON, então a mensagem continua válida mesmo se quem chamou descartar o `JsonDocument`.
- **Testes:** formato de cada fábrica, chave diferente em outra execução, campos obrigatórios, tenant inválido, `flowId` vazio, horário fora de UTC, JSON sem `Source`, texto no JSON, payload depois do descarte e ida e volta em JSON.

## Onde
integration-hub: `Domain/Messages/PendingExecutionMessage`, `Domain/Enums/MessageSource`, `Domain.UnitTests/Messages`

## Resultado / impacto
O contrato da fila `pending.executions` fica fechado e testado antes de alguém publicar. O contrato completo está comentado no [PD-93825](https://me.pro.mercadoe.rocks/pd-93825).

O Router passou a publicar com o `ForEvent` na [PD-104944](../2026-11-26_PD-104944_router-publica-pending-executions/README.md) (!327). O `correlationId` ficou de fora e está anotado no PD-93825 pra voltar.

## Imagens
Sem prints (back).
