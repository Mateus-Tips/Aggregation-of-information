---
data: 2026-12-01
ticket: PD-105224
ticket_url: https://me.pro.mercadoe.rocks/pd-105224
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/334
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [back]
---

# Regra e testes de paridade entre REST e MCP

## Resumo
Deixei escrita no guia de agentes a regra de paridade entre REST e MCP, e coloquei testes que quebram quando um campo novo chega na API e não chega na tool MCP.

## Problema
No review do !331 ([PD-105079](../2026-12-01_PD-105079_eventos-por-tipo-documento/README.md)), o campo `events` chegou no `GET /v1/document-types`, mas não no `list_document_types` do MCP. A tool monta a resposta à mão, então o campo ficou pra trás.

## Por que
O agente de IA usa o MCP. Se um campo não chega lá, o agente trabalha com menos informação que a tela, e ninguém percebe.

## Como
- **`AGENTS.md`:**
  - campo novo num tipo de resposta REST que uma tool MCP copia vai pro record da tool no mesmo MR, junto com o `[Description]` e o README das tools;
  - deixar o campo fora do MCP exige colocá-lo na lista de exceções do teste e justificar no MR;
  - regra ou input novo de criar, testar ou ativar fluxo passa pelas tools `create_integration`, `test_integration` e `activate_integration`.
- **`docs/agents/patterns.md`:** ponteiro pra essa regra do `AGENTS.md`.
- **Testes de paridade (`DocumentTypeToolsTests`):** comparam por reflexão os campos do tipo REST com os do record da tool. Campo do REST sem par no MCP quebra o teste, a menos que esteja na lista de exceções:
  - `DocumentTypeItem` com `list_document_types`: fica de fora o `HasContract`, que no MCP vira `mappable`;
  - `DocumentContract` com `get_target_schema`: ficam de fora `DocumentTypeId`, `Fingerprint` e `ResolvedAt`, que são internos;
  - `ContractField` com `get_target_schema`: fica de fora o `Pattern`, que já não ia pro MCP antes.
- Conferi que os testes falham quando o campo extra existe só no REST.

## Onde
integration-hub: `AGENTS.md`, `docs/agents/patterns.md`, `DocumentTypeToolsTests`

## Resultado / impacto
Um campo novo que chega na API e não chega no MCP passa a quebrar o build, e não depende mais do review pegar.

`search_integration_logs` e `get_execution_steps` já devolvem o próprio tipo da query, então não precisam de teste. Sem dependência de deploy.

## Imagens
Sem prints (back).
