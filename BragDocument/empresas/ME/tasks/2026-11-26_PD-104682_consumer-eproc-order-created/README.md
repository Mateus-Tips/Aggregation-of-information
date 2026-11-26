---
data: 2026-11-26
ticket: PD-104682
ticket_url: https://me.pro.mercadoe.rocks/pd-104682
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/324
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [back]
---

# Router de eventos: Hub lê o tópico `eproc-order-created`

## Resumo
É a primeira peça do Router de eventos do iPaaS ([PD-93825](https://me.pro.mercadoe.rocks/pd-93825)). O Hub passa a ler o tópico `eproc-order-created` do Redpanda e loga cada pedido criado: tenant, id do pedido e eventId.

## Problema
O iPaaS não reagia a eventos do eProc. Pra disparar fluxo quando um pedido é criado, o Hub precisava primeiro ler o tópico.

## Por que
É a base do Router. Filtrar por flow de evento e publicar no ME Queue fica pro [PD-104683](../2026-11-26_PD-104683_mensagem-pending-executions/README.md).

## Como
- **Projeto novo `src/EventRouter`,** no formato do `communication-follow-up-api` (mesma imagem, um projeto e uma chave por worker):
  - usa `ME.KafkaClient.Csharp` 10.2.0 e `ME.Eproc.Contracts` 3.88.0;
  - `EventRouterConfiguration` estende a config do Kafka com `Enabled`, então a chave e a config ficam na mesma seção;
  - `AddEventRouterLayer` registra os consumers só com a chave ligada. Ligada sem `BootstrapServer` ou `Consumers`, o startup falha com o nome da seção que falta;
  - os tipos da lib ficam só na borda.
- **`OrderCreatedEventConsumer`:** lê o header `X-EVENT-ID` e loga `CustomerId` (tenant), `Id` (pedido) e eventId.
- **Chave desligada por padrão:** em trunk, QA, STG e prod nada muda até o deployment do Router existir ([PD-104684](../2026-11-26_PD-104684_deploy-router-eventos/README.md)). A config do Kafka por ambiente fica no Helm.
- **Jenkinsfile (trunk):** o ArgoCD também reinicia o `integration-hub-event-router`. Sem isso, o Router ficaria com a imagem velha.
- **Sonar:** o `closurePreEnv` apaga `.coverage` e `.test-report` antes dos testes. A pasta do Jenkins é reaproveitada entre builds e o Sonar lia relatório velho, quebrando com `Line 342 is out of range`. A correção definitiva é na shared library.
- **Testes (projeto novo `EventRouter.UnitTests`):**
  - log com tenant, pedido e eventId;
  - mensagem sem header;
  - `Value` nulo;
  - registro com a chave ligada, desligada ou sem seção;
  - falha de startup com config incompleta.
  - Também foi testado local com Redpanda.

## Onde
integration-hub: `src/EventRouter` (novo), `tests/EventRouter.UnitTests` (novo), `Program.cs` da WebApi, `.slnx`, `build/Dockerfile`, Jenkinsfile, `AGENTS.md` e `docs/agents`

## Resultado / impacto
O Hub recebe os pedidos criados no eProc, que é a entrada do Router de eventos. Quem roda o Hub sem Redpanda não é afetado, porque a chave vem desligada no Development. O Scheduler pode seguir o mesmo formato, com `src/Scheduler` atrás da própria chave.

## Imagens
Sem prints (back).
