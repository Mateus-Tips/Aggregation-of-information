---
data: 2026-11-23
ticket: MW-93308
ticket_url: https://me.pro.mercadoe.rocks/pd-93308
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/539
projeto: Partner Portal (iPaaS)
tipo: melhoria-ux
camada: [front, bff]
---

# Problemas de mapeamento aparecem no próprio campo

## Resumo
Os problemas de mapeamento passaram a aparecer no campo afetado, não num toast genérico. Conflito que descartaria um campo fica em vermelho e segura a etapa. Aviso e falha da IA ficam em amarelo, sem travar.

## Problema
O BFF descartava o `target` e os `conflicts` do 422 do Hub, e os avisos do compose viravam um toast genérico. A pessoa não sabia qual campo corrigir. As `failures` da geração por IA na Busca de Produtos eram ignoradas.

## Por que
Fecha a outra metade da [MW-93307](../2026-11-13_MW-93307_compose-422-campo-descartado/README.md): o Hub passou a recusar com 422 e a listar os campos, e o portal precisava mostrar isso no lugar certo.

## Como
- **BFF (`integrations-mappings`):** o 422 do Hub chega ao front com `target` e `conflicts`.
- **`mappingFieldIssues`:** helper único com os códigos que bloqueiam, a mensagem traduzida de cada um e a junção por campo (erro vence aviso). `shape_normalized` não aparece, porque não há o que corrigir. `index_list_source` fica em amarelo.
- **Compatível com os dois Hubs:** monta os problemas a partir do 200 com `warnings` ou do 422 com `conflicts`. Por isso o portal pôde subir antes do Hub.
- **Casar duas listas de origem:** ligar um campo de uma lista (ex.: `entregas.quantidade`) num destino que já vem de outra lista (ex.: `itens`) abre o balão "Como casar entregas com itens?". A pessoa escolhe o campo que identifica o item em cada lista, e o portal monta a transformação. Até resolver, a linha mostra "Casar listas" e o Próximo fica bloqueado, em vez de o Hub recusar com `iterator_path_mismatch`.
- **Quando o vermelho some:** com qualquer mudança real no mapeamento da operação, pelo canvas ou pelo chat da IA. Clicar na linha ou abrir balão não limpa. "Refazer mapeamento com IA" limpa os erros antigos.
- **Canvas:** vários erros e avisos ao mesmo tempo, variante amarela com triângulo, avisos do `/preview` no campo e linha da conexão em vermelho. Ao lado do Próximo: "Corrija os campos destacados em vermelho para continuar."
- **Busca de Produtos:** `failures` da IA viram aviso no campo, por aba de operação.
- **Modal de transformação:** 422 do Hub mostra texto traduzido pedindo pra reescrever a descrição. Os outros erros mostram a mensagem genérica, e a original vai pro Faro (`pushError`).
- **E2E (`publish`):** saiu o clique no checkbox removido no MW-90679, que prendia o passo de 8 a 10 minutos nos fluxos Inbound e Outbound.
- **ADR-065** registra as decisões. i18n nos 6 locales, e o toast `composeWarning` foi removido.

## Onde
partner-portal: BFF `integrations-mappings`, wizard de integração (mixin, canvas, árvore ME), Busca de Produtos, modal de transformação, E2E `publish`, ADR-065, locales

## Resultado / impacto
A pessoa vê no campo o que precisa corrigir, e um conflito não passa mais sem aviso.

Validação descrita no MR:
- regressão nos 3 fluxos (Inbound, Outbound, Busca de Produtos) sem problema, com os conflitos simulados interceptando respostas do Hub;
- 16 fluxos já criados passam pelo decompose e compose novos sem conflito;
- reexecução de 117 execuções inbound sem regressão.

Não coberto: reexecução de outbound e recriação dos fluxos do zero pela IA.

Comportamento conhecido, fora do card e já presente em `develop`: salvar de novo um fluxo inbound faz `$string(X)` sair `null` em vez do texto `"null"` (detalhes na ADR-065).

## Imagens
Inbound: conflito em vermelho segurando a etapa e aviso em amarelo.
![Vermelho e amarelo](01-vermelho-e-amarelo.png)

Hub respondendo 422 com dois conflitos: os dois campos em vermelho.
![422 com dois campos](02-422-dois-campos.png)

Busca de Produtos: falha da IA em amarelo na aba getAll.
![Falha da IA](03-busca-produtos-falha-ia.png)
