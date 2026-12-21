---
data: 2026-12-21
ticket: PD-106426
ticket_url: https://me.pro.mercadoe.rocks/pd-106426
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/370
projeto: Partner Portal (iPaaS)
tipo: bug
camada: [back]
---

# Hub aceita o novo erro de chave duplicada do identity

## Resumo
O integration-hub passou a reconhecer `DuplicatedRecordException` além de `DuplicateKeyException` quando a API key do fluxo já existe no me-identity-api, e volta a ler o secret da chave existente.

## Problema
Itens de fluxos agendados e por evento falhavam antes do pipeline quando a API key do fluxo (`ipaas-<flowId>`) já existia. O identity !40 ([PD-106315](https://me.pro.mercadoe.rocks/pd-106315)) passou a responder "chave já existe" com `DuplicatedRecordException`, e o Hub tratava isso como erro real. No trunk, em 17/12 às 18:18, 9 de 10 itens de um fluxo agendado falharam assim.

## Por que
O identity !40 já está no trunk, então o Hub precisava aceitar os dois nomes antes de ele subir nos outros ambientes.

## Como
- **`LegacyKeycloakError`:** novo `IsDuplicateKey`, que aceita os dois nomes de exceção.
- **`LegacyKeycloakApiService`:** os dois pontos que checavam chave duplicada usam `IsDuplicateKey`. O fluxo segue o mesmo: cria primeiro e, se já existe, lê o secret na listagem do tenant.
- **Testes:** casos de chave duplicada com o corpo antigo e o novo. `docs/agents/infrastructure.md` atualizado.

## Onde
integration-hub: `LegacyKeycloakError`, `LegacyKeycloakApiService`, testes e docs

## Resultado / impacto
Itens de fluxo com chave já existente voltam a rodar. O delete de chave não mudou no identity, então segue igual. Este MR precisa chegar em cada ambiente antes do identity !40.

## Imagens
Sem prints: só back-end.
