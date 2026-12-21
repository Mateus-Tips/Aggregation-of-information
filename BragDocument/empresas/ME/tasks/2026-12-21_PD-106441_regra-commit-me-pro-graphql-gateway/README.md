---
data: 2026-12-21
ticket: PD-106441
ticket_url: https://me.pro.mercadoe.rocks/pd-106441
mr:
  - https://gitlab.miisy.me/meweb/api/graphql-gateway/-/merge_requests/11
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [back]
---

# Regra de commit do ME Pro no AGENTS.md do graphql-gateway

## Resumo
Troquei no `AGENTS.md` do graphql-gateway a regra de commit do Jira pelo formato do ME Pro, para os próximos commits e MRs saírem no padrão certo.

## Problema
O `AGENTS.md` mandava escrever o commit como `JIRA <TICKET-ID> - <description>`, mas o time usa o formato do ME Pro.

## Por que
Etapa zero da atualização de dependências do graphql-gateway (card pai [PD-106435](https://me.pro.mercadoe.rocks/pd-106435)).

## Como
- **`AGENTS.md`:** commit `ME.PRO <CARD> - <tipo>: <descrição>`, título do MR `ME.PRO <CARD> - <descrição>` e branch `feature/<CARD>`.
- Nenhum outro arquivo muda. Os ADRs e o histórico de commits com tickets antigos ficam como estão.

## Onde
graphql-gateway: `AGENTS.md`

## Resultado / impacto
Sem efeito em runtime. `yarn install --frozen-lockfile`, `yarn eslint` e `yarn test` (2 suítes, 55 testes) passam, e o boot respondeu 200 em `POST /graphql`. `yarn audit` igual antes e depois (438 alertas).

## Imagens
Sem prints: só documentação.
