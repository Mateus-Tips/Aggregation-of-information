---
data: 2026-12-07
ticket: PD-104972
ticket_url: https://me.pro.mercadoe.rocks/pd-104972
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/346
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [back]
---

# Router de eventos roda como módulo próprio do host

## Resumo
O Router de eventos saiu do processo do Hub. A mesma imagem sobe só o Router quando `HostConfiguration:Module=EventRouter`, no mesmo modelo do Scheduler, sem Mongo nem API do Hub. O Helm que liga a chave está na [PD-105464](../2026-12-07_PD-105464_helm-router-modulo/README.md).

## Problema
O Router rodava dentro do processo do Hub. O pod do Router subia o Hub inteiro, e a fila `events` era consumida pelos dois pods.

## Por que
O Router precisa de pouca coisa: consumers Kafka, o cliente do ME Queue pra publicar na `pending.executions` ([PD-104944](../2026-11-26_PD-104944_router-publica-pending-executions/README.md)), health e métricas.

## Como
- **`EventRouterHost`:** host mínimo do Router (`AddMEWebApi`, `AddEventRouterLayer`, middleware em modo Worker), com BasePath `integration-hub-event-router` e config em `appsettings.EventRouter*.json`.
- **`HostModules`:** `ModuleKey`, `IsModule` e `UseModuleSettingsFiles` saíram do `SchedulerHost`. O `Program.cs` escolhe o módulo e troca os `appsettings` antes do `Build`. O modo Hub não registra mais o `AddEventRouterLayer`.
- **`AddEventRouterLayer`:** sem `EventRouterConfiguration:Enabled`, porque o módulo sempre roda o Router. Registra o próprio `AddMeQueue` e falha ao subir se `BaseUrl` ou `CredentialKey` vier vazio.
- **Dev local:** perfil `EventRouter` no `launchSettings.json`.
- **Testes:** `EventRouterModuleHostTests` (health com e sem BasePath, publisher do ME Queue, sem API nem consumer `events`) e `HubHostWithoutEventRouterTests`.
- **Docs:** `AGENTS.md`, `README.md` e `docs/agents` com o novo módulo.

## Onde
integration-hub: `EventRouterHost`, `HostModules`, `Program.cs`, `AddEventRouterLayer`, `launchSettings.json`, testes e docs

## Resultado / impacto
O pod do Router sobe só o Router, e a fila `events` passa a ser consumida só pelo `integration-hub-api`.

A ordem de deploy foi o Helm primeiro e depois este MR. Se o hub subisse antes, o pod do Router subiria como Hub e pararia de consumir o Kafka.

Falta tirar do Helm as envs do Hub que o Router não usa (Mongo, Elastic, Pusher) e o `EventRouterConfiguration__Enabled`. Fica pra depois deste MR em produção.

## Imagens
Sem prints (back).
