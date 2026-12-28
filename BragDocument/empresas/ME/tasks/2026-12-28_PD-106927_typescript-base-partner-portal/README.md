---
data: 2026-12-28
ticket: PD-106927
ticket_url: https://me.pro.mercadoe.rocks/pd-106927
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/635
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [front, bff]
---

# TypeScript no Partner Portal: base, checagem de tipos e lint

## Resumo
Deixei o partner-portal pronto para receber TypeScript, com `.js` e `.ts` convivendo, checagem de tipos no Jenkins e lint nas mesmas regras do `.js`. Três módulos pequenos foram convertidos para provar que tudo funciona junto.

## Problema
O portal só tinha JavaScript. A etapa Typecheck do Jenkins estava desligada e lint, testes, cobertura e `contract:check` não liam `.ts`.

## Por que
Etapa 1 da conversão para TypeScript (card pai [PD-106925](https://me.pro.mercadoe.rocks/pd-106925)). As etapas seguintes ([PD-106928](../2026-12-28_PD-106928_typescript-utils-constants-enums-partner-portal/README.md), [PD-106929](../2026-12-28_PD-106929_typescript-services-stores-plugins-partner-portal/README.md) e [PD-106930](../2026-12-28_PD-106930_typescript-bff-servidor-modulos-partner-portal/README.md)) convertem as pastas. Vem depois da [migração para Nuxt 4 e Vue 3](../2026-12-28_PD-106589_migracao-nuxt4-vue3-partner-portal/README.md).

## Como
- **Tipos:** `tsconfig.json` aponta para as configs que o Nuxt gera em `.nuxt/` (modo `strict`, JavaScript aceito e não conferido). Script novo `yarn typecheck`.
- **Jenkins:** a etapa Typecheck roda `yarn typecheck`.
- **Lint:** `.ts` e `<script lang="ts">` seguem as regras do `.js`. `any`, `@ts-ignore` e `@ts-nocheck` são erro. `@ts-expect-error` só passa no formato `// @ts-expect-error External: <motivo>`.
- **contract:check:** `scripts/register-typescript.cjs` carrega módulos `.ts` com o próprio `typescript`, sem dependência a mais.
- **Vitest e Prettier:** incluem `.ts`. Arquivos `.d.ts` ficam fora da cobertura.
- **Nuxt:** `nuxt.config.js` virou `nuxt.config.ts`. `src/plugins/vue-i18n.d.ts` diz aos tipos que o i18n usa o modo `legacy`.
- **Convertidos:** `isTruthyFlag` (util), `flowSchedule` (service) e `bootCheck` (servidor).
- **Testes novos:** provam que `no-console`, `portal/no-comments`, `portal/comment-language` e `no-explicit-any` pegam violação em TypeScript.

## Onde
partner-portal: `tsconfig.json`, `nuxt.config.ts`, config do ESLint, Vitest e Prettier, `scripts/register-typescript.cjs`, Jenkinsfile e os três módulos convertidos.

## Resultado / impacto
Nada muda para o usuário. Segundo o MR, em Node 24: `yarn lint:fix`, `yarn eslint` e `yarn typecheck` sem erro; `yarn typecheck` com erro proposital em um `.ts` e em um `.vue` sai com código 2 e aponta `TS2322`; `yarn test` com 457 arquivos e 8412 testes passando; `yarn contract:check` com 8 specs e 10 documentos sem diferença; `yarn build` concluído. O servidor de `.output` respondeu `/healthz` = `healthy`, `/` = 200, `/api/keys` sem sessão = 401 e `POST` sem origem = 403. `docker build` não foi rodado (Docker desligado na máquina), mas o Dockerfile não mudou.

## Imagens
Sem prints: sem mudança de tela.
