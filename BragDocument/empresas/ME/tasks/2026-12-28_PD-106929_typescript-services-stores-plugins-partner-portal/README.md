---
data: 2026-12-28
ticket: PD-106929
ticket_url: https://me.pro.mercadoe.rocks/pd-106929
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/637
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [front, bff]
---

# TypeScript no Partner Portal: services, stores, plugins e middleware

## Resumo
Converti para TypeScript, em modo `strict`, os 58 arquivos de `src/services`, `src/stores`, `src/plugins`, `src/middleware` e `src/directives`. Também tipei o que os plugins injetam (`$axios`, `$auth`, `$meToast`, `$meModal`, `$formatDate`, `$pusher`).

## Problema
Serviços, stores e plugins ainda eram `.js`, e a migração das telas vai precisar dos tipos do que os plugins injetam.

## Por que
Etapa 3 da conversão para TypeScript (card pai [PD-106925](https://me.pro.mercadoe.rocks/pd-106925)). Vem depois da [PD-106928](../2026-12-28_PD-106928_typescript-utils-constants-enums-partner-portal/README.md).

## Como
- **Serviços:** tipos das respostas das APIs, dos clients gRPC, do MCP, das conexões e dos fluxos de organização. Campo que a API pode não mandar é opcional no tipo.
- **Stores:** estado e actions de `app`, `organization` e `workflowParameter`.
- **Plugins:** `PortalAuth`, `PortalUser`, `PortalAxios`, `MeModal` e `ConfirmOptions` exportados. `$i18n.tc` declarado em `vue-i18n.d.ts`.
- **Middleware e diretivas:** `auth`, `developer`, `migration-enabled`, `mask` e `tooltip`.
- **Erro do upstream:** arquivo novo `services/http/upstream-error.ts` lê mensagem, resposta e status do erro em um lugar só, usado por cinco serviços.
- **Dependências:** `@types/express`, `@types/jsonwebtoken` e `@types/randomstring` em `devDependencies`, só para os tipos.
- **Pusher:** `07.pusher.client.ts` ganhou um `@ts-expect-error`, porque os tipos do `pusher-js` exigem `transport` e a lib já usa um valor padrão.

## Onde
partner-portal: `src/services`, `src/stores`, `src/plugins`, `src/middleware`, `src/directives`, `vue-i18n.d.ts`, README e guias.

## Resultado / impacto
Nada muda para o usuário. Segundo o MR, em Node 24: `yarn lint:fix`, `yarn eslint` e `yarn typecheck` sem erro; `yarn test` com 457 arquivos e 8412 testes passando; `yarn contract:check` sem diferença; `yarn build` concluído; servidor de `.output` com `/healthz` = 200, `/api/keys` sem sessão = 401 e `POST` sem origem = 403; `/login` no Chromium carrega. Não ficou `.js` nas cinco pastas. Comparando o `.js` antigo com o `.ts` sem os tipos: 38 iguais, 19 com mudança de forma e 1 só com o comentário novo. Não houve teste com login real.

## Imagens
Sem prints: sem mudança de tela.
