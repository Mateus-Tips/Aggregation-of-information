---
data: 2026-12-21
ticket: PD-106591
ticket_url: https://me.pro.mercadoe.rocks/pd-106591
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/621
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [bff]
---

# BFF Express dentro do Nitro no Partner Portal

## Resumo
O BFF Express de `src/api` passou a rodar dentro do Nitro por um adaptador de prefixo, sem mudar os handlers. É a etapa 2 da migração Nuxt 4 / Vue 3.

## Problema
O BFF era montado pelo `serverMiddleware` do Nuxt 2, que não existe no Nuxt 4. Os `.proto` do gRPC eram lidos por `__dirname` e `require`, que não funcionam no bundle do Nitro.

## Por que
Etapa 2 da migração ([PD-106589](https://me.pro.mercadoe.rocks/pd-106589)), depois da [PD-106590](../2026-12-21_PD-106590_nuxt4-esqueleto-partner-portal/README.md). O MR entrou na branch `feature/PD-106589`. `/api/auth` fica de fora: a sessão no servidor entra na etapa 3.

## Como
- **Adaptador (`server/utils/mountExpress.js`):** `matchBffRoute` escolhe o prefixo mais longo e não casa só pelo começo da string (`/api/keysxyz` não cai em `/api/keys`). `callExpress` entrega ao Express o `req.url` sem prefixo e o `req.originalUrl` inteiro, como o connect do Nuxt 2.
- **Rotas (`server/bffRoutes.js`, `server/middleware/10.bff.js`):** as 27 rotas do antigo `serverMiddleware`, na mesma ordem, carregadas sob demanda e guardadas em cache. Carga que falha sai do cache.
- **Erros do BFF:** erro repassado pelo Express responde com o mesmo shape do Nuxt 2 (`{ status, message, name }`). Abaixo de 500 nada é logado. De 500 para cima loga só message e stack e responde mensagem genérica. O corpo da requisição não vai mais para o log.
- **Métricas (`server/middleware/00.metrics.js`):** roda antes do BFF, fora do adaptador, e o label `http_route` continua igual.
- **gRPC (`src/services/grpcs/protoPath.js`):** os 6 services carregam o `.proto` por caminho absoluto de `PORTAL_PROTO_DIR`, com `src/services/grpcs/protos` como padrão no dev. No container, `.output/server/protos`.
- **Nitro e Docker:** `@grpc/grpc-js` e `@grpc/proto-loader` ficam externos, um hook `compiled` copia os `.proto` e o Dockerfile define `ENV PORTAL_PROTO_DIR=.output/server/protos`.
- **Testes:** 79 specs de `tests/unit/api` e `tests/unit/services` convertidos de Jest para Vitest, sem mudar asserção nem handler. Specs novos: `mountExpress.spec.js`, `protoPath.spec.js` e `bffMiddleware.spec.js`. O lint passa a barrar `jest.mock` e similares em `tests/**`, exceto em 27 specs ainda não portados.

## Onde
partner-portal: `server/`, `src/services/grpcs/`, `nuxt.config.js`, `Dockerfile`, `Jenkinsfile`, `eslint.config.mjs`, `tests/unit/`. Apagado: `src/api/health.js`.

## Resultado / impacto
Etapa sem tela. Vitest nas pastas portadas: 213 arquivos, 3786 testes passando. Todas as rotas `/api/*` testadas por curl sem sessão deram 401, em dev e no container (app mínimo com o `server/` deste MR). `/metrics` mostra o label por prefixo. Até a etapa 3 o login do front não funciona. Risco de deploy citado no MR: se faltar env `PORTAL_*_GRPC`, o pod sobe e só a rota afetada responde 500 (no Nuxt 2 o pod caía no boot); a checagem no boot entra na etapa 9, junto com o `PORTAL_PROTO_DIR` no helm.

## Imagens
Sem prints: sem mudança visual.
