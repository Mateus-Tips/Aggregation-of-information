---
data: 2026-11-26
ticket: PD-104944
ticket_url: https://me.pro.mercadoe.rocks/pd-104944
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/327
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [back]
---

# Router de eventos publica os pedidos criados na `pending.executions`

## Resumo
O Router de eventos deixou de só logar. Cada pedido criado no eProc (`eproc-order-created`) vira uma `PendingExecutionMessage` na fila `pending.executions` do ME Queue, de onde o Event Worker vai consumir.

## Problema
O Router lia o tópico ([PD-104682](../2026-11-26_PD-104682_consumer-eproc-order-created/README.md)), mas só logava o evento. Nada chegava ao ME Queue.

## Por que
É o passo que liga o evento do eProc à execução do fluxo: o Router valida e mapeia o evento, e a checagem de "tenant tem fluxo de evento" fica no consumo da `pending.executions`.

## Como
- **`EventConsumerBase<TMessage>`:** junta o que todo consumer de tópico repete: lote, leitura do `X-EVENT-ID`, publicação e logs. Cada consumer só implementa o `Map`.
- **Tratamento de erro:**
  - evento incompleto é descartado com `Warning`;
  - falha de ambiente ou transitória (rede, 5xx, 401, 403, 404, 408, 429 ou status inesperado do ME Queue) gera `LogError` e é relançada. O lote não é confirmado e o Kafka reentrega, sem perder evento, porque a chave evita duplicar;
  - mensagem recusada pela fila (400, 413, 422) gera `LogError` e é descartada, pra uma mensagem ruim não travar a partição de todos os tenants.
- **`OrderCreatedEventConsumer`:** tenant = `CustomerId`, documento = `Id`, `OccurredAt` = horário do evento no Kafka (UTC). A chave é `event:<X-EVENT-ID>:<Id>`, montada pela mensagem do [PD-104683](../2026-11-26_PD-104683_mensagem-pending-executions/README.md).
- **`MeQueuePendingExecutionPublisher`:**
  - publica pelo `MeQueueClient`, porque o produtor da SDK põe uma chave de idempotência aleatória e não deixa trocar;
  - usa a chave da mensagem, `MessageGroupId` = tenant e `traceparent` nos headers, pro rastreio seguir até o Event Worker;
  - a SDK não confere o status de cada mensagem, então só `enqueued` e `skipped` contam como sucesso.
- **`MeQueueConstants`** (no Domain): nome da fila e status aceitos, pro Event Worker e o Schedule usarem os mesmos.
- **Testes:**
  - publicação com os campos e a chave certos;
  - descarte de evento incompleto (7 casos);
  - falhas de ambiente que relançam e recusas que descartam e seguem o lote;
  - lote com várias mensagens, trace, status aceitos e recusados e registro no DI.

## Onde
integration-hub: `src/EventRouter` (`Consumers/`, `Publishing/`), `MeQueueConstants` no Domain, `EventRouter.UnitTests`, `docs/agents/reference.md`

## Resultado / impacto
No trunk, um pedido publicado no `eproc-order-created` já gera uma mensagem na `pending.executions` e um log com a chave.

O `ME.Kafka` reentrega sem limite e sem DLQ. Por isso só a mensagem recusada pela fila é descartada: descartar em erro de ambiente perderia todos os eventos do período.

## Imagens
Sem prints (back).
