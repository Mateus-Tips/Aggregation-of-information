---
data: 2026-12-28
ticket: PD-106930
ticket_url: https://me.pro.mercadoe.rocks/pd-106930
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/638
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [bff]
---

# TypeScript no Partner Portal: BFF, servidor e módulos

## Resumo
Converti para TypeScript, em modo `strict`, o servidor do portal: `src/api`, `server` e `modules`. Rotas, respostas e login continuam iguais.

## Problema
O BFF, o servidor Nitro e os módulos ainda eram `.js`.

## Por que
Etapa 4 e última da conversão dos arquivos (card pai [PD-106925](https://me.pro.mercadoe.rocks/pd-106925)). Vem depois da [PD-106929](../2026-12-28_PD-106929_typescript-services-stores-plugins-partner-portal/README.md). Os únicos `.js` que restam em `src`, `server` e `modules` são os de `src/mixins`, que saem com as telas na PD-106926.

## Como
- **BFF (`src/api`):** `req.body`, `req.query` e resposta de upstream com tipo parcial, sem supor campo que pode faltar.
- **Sessão na requisição:** `req.decodedToken` tem um tipo só, `TokenClaims`, declarado em `src/api/verify-token.ts`.
- **Servidor (`server`):** tipos de OIDC, sessão, transação de login e rotas do BFF. Login, CSRF, selagem de cookie e refresh receberam só tipos.
- **Lint:** arquivo `.js` novo em `src` ou `server` é recusado, menos em `src/mixins`. Há teste que prova a regra.
- **Docs:** `AGENTS.md`, guias e README apontam para os `.ts`. `atlas.yaml` passa a declarar `TypeScript`.
- **Mudanças de forma, com o mesmo resultado:** o `catch` lê o erro uma vez em constantes, `Number(...)` explícito e `{ x }` virou `{ x: x }` em alguns pontos. A lista está na descrição do MR.

## Onde
partner-portal: `src/api`, `server`, `modules`, regra de lint, `atlas.yaml`, `AGENTS.md` e guias.

## Resultado / impacto
Nada muda para o usuário. Segundo o MR, em Node 24: `yarn lint:fix`, `yarn eslint` e `yarn typecheck` sem erro; `yarn test` com 457 arquivos e 8420 testes passando; `yarn contract:check` sem diferença; `yarn build` concluído; `yarn audit --level high` sem item alto ou crítico e `yarn.lock` sem mudança. Servidor compilado de antes da migração e o desta branch, lado a lado, sem sessão e com upstreams desligados: mesmos status em `/healthz` (200), nos 28 prefixos do BFF (401, e 403 no `POST` sem origem), em `/api/mcp` (401), nos dois `/.well-known` (200), em `/api/auth/me` (401), `/api/auth/callback` sem parâmetros (400), `/api/auth/login` (302) e na subida sem `PORTAL_AUTH_SECRET` (encerra com 1). Comparando o `.js` antigo com o `.ts` sem os tipos: 55 iguais e 20 com mudança de forma. Não houve teste com login real nem com upstream real.

## Imagens
Sem prints: sem mudança de tela.
