---
data: 2026-12-28
ticket: PD-106928
ticket_url: https://me.pro.mercadoe.rocks/pd-106928
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/636
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [front, bff]
---

# TypeScript no Partner Portal: utils, constants e enums

## Resumo
Converti para TypeScript, em modo `strict`, os 201 arquivos de `src/utils`, `src/constants` e `src/enums`. A mudança é só de tipos: o código que roda continua o mesmo, com poucas exceções pequenas que dão o mesmo resultado.

## Problema
Depois da base de TypeScript ([PD-106927](../2026-12-28_PD-106927_typescript-base-partner-portal/README.md)), essas três pastas ainda eram `.js`, sem checagem de tipos.

## Por que
Etapa 2 da conversão para TypeScript (card pai [PD-106925](https://me.pro.mercadoe.rocks/pd-106925)). As etapas seguintes são a PD-106929 e a PD-106930.

## Como
- **Tipos:** constantes, enums e utils compartilhados, critérios, monitoramento, organizações, migrações e integrações (fluxo, nó, mapeamento, conexão, operação, Farol e o contrato entre o wizard e cada tipo de fluxo, `FlowKind`).
- **Imports:** atualizados em `src`, `server`, `modules` e testes. O que o BFF carrega continua com import relativo.
- **Testes:** `meIcons.spec.js` e `usedKeys.spec.js` agora leem `.ts` também, senão perderiam cobertura.
- **Dependência:** `@types/lodash` em `devDependencies`, só para os tipos.
- **Mudanças de forma, com o mesmo resultado:** por exemplo `cutText` testa `value && value.length`, `resolveTrafficTimelineInterval` subtrai com `getTime()` e a chave de busca das tabelas usa `String(...)`. A lista completa está na descrição do MR.

## Onde
partner-portal: `src/utils`, `src/constants`, `src/enums`, imports em `src`, `server`, `modules` e testes, README, AGENTS e guias.

## Resultado / impacto
Nada muda para o usuário. Segundo o MR, em Node 24: `yarn lint:fix`, `yarn eslint` e `yarn typecheck` sem erro; testes com 457 arquivos e 8412 passando; `yarn contract:check` com 8 specs e 10 documentos sem diferença; `yarn build` concluído; servidor de `.output` com `/healthz` = `healthy`, `/api/keys` sem sessão = 401 e `POST` sem origem = 403. Não ficou `.js` nas três pastas e não há `any`, `@ts-ignore` nem `as unknown as`. Comparando o `.js` antigo com o `.ts` sem os tipos: 175 arquivos iguais, 3 só com a extensão do import diferente, 7 só com quebra de linha diferente e 16 com a mudança de forma. Não houve teste com login real.

## Imagens
Sem prints: sem mudança de tela.
