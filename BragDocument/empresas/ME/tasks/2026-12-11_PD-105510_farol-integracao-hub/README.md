---
data: 2026-12-11
ticket: PD-105510
ticket_url: https://me.pro.mercadoe.rocks/pd-105510
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/356
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [back]
---

# Farol de Integração guardado por organização no Hub

## Resumo
O Hub passou a guardar o Farol de Integração de cada organização, com `GET` e `PUT /v1/integration-lighthouse`, controle de versão contra gravação concorrente e limpeza dos dados pessoais 2 meses depois do go-live.

## Problema
O Farol de Integração (avaliação de prontidão do cliente antes de integrar) não tinha onde ser salvo. Sem isso, o portal não conseguia salvar e retomar o preenchimento.

## Por que
É o back do Farol. A página no portal é o [PD-105511](https://me.pro.mercadoe.rocks/pd-105511), que depende deste MR.

## Como
- **Domínio:** agregado `IntegrationLighthouse`, um por `TenantId` e sem histórico: só a versão atual, com data e autor da última gravação. Placar e plano continuam calculados no front.
- **Persistência:** coleção `IntegrationLighthouse` no MongoDB, índice único `ux_tenant` criado pela migration `0022`. O PUT grava com controle otimista: sem `version` só cria, com `version` só substitui se o documento ainda está nessa versão; senão responde 409.
- **LGPD:** `PersonalData` (nomes, e-mails e férias) e `UpdatedBy` expiram 2 meses depois do go-live, ou do último save sem go-live. A leitura já esconde os dois depois do prazo, e um hosted service zera os vencidos na subida e a cada 6 horas (`UpdateMany` idempotente, seguro com várias réplicas). O diagnóstico técnico fica.
- **API:** `GET` responde 200 ou 204 sem Farol; `PUT` cria ou substitui e responde 200, ou 409 com versão velha. O tenant vem só do token, então uma organização não lê nem grava a de outra.
- **Validação (400):** `answers` objeto, `personalData` objeto ou null, `goLiveDate` entre 2000-01-01 e hoje + 10 anos, sem chave começando com `$`, sem chave repetida, sem número que não cabe no BSON, e no máximo 1 MB de JSON. O erro traz o caminho do campo.
- **Contrato:** o resto da tela vai em `answers`, guardado como o portal manda, pro front evoluir sem migração.
- **Testes:** unitários do agregado, handlers, validator e da rotina de limpeza; integração do repositório e do controller (isolamento entre tenants, versão velha = 409, criação concorrente = um 200 e um 409, limites de validação).
- **Nome:** o que era `readiness` virou `lighthouse` em tudo durante a review.

## Onde
integration-hub: domínio, persistência (MongoDB + migration 0022), hosted service de limpeza, controller, Swagger e guias em `docs/agents`

## Resultado / impacto
O portal pode salvar e retomar o Farol de cada organização sem risco de uma gravação apagar a outra, e os dados pessoais somem sozinhos depois do prazo. Deploy sem Helm nem config nova: o índice e a rotina sobem com o Hub.

## Imagens
Sem prints (só back).
