---
data: 2026-12-22
ticket: PD-106242
ticket_url: https://me.pro.mercadoe.rocks/pd-106242
mr:
  - https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/188
projeto: Login Hipster
tipo: tech-debt
camada: [front]
---

# Nuxt, Vue e libs de runtime do Login Hipster na versão mais nova do major

## Resumo
Atualizei Nuxt (2.17.0 para 2.18.1), Vue (2.7.14 para 2.7.16) e as libs de runtime do me-login-hipster. Nenhum código da aplicação mudou.

## Problema
O Nuxt, o Vue e as libs de runtime estavam atrás da versão mais nova dentro do major atual. No `yarn.lock`, `vue-template-compiler` e `vue-server-renderer` continuavam na 2.7.14 por causa do Nuxt, e o Vue recusa compilador e renderer de versão diferente da sua.

## Por que
Etapa 7 da atualização de dependências do Login Hipster ([PD-105797](https://me.pro.mercadoe.rocks/pd-105797)), depois da [PD-106241](../2026-12-21_PD-106241_toolchain-login-hipster/README.md).

## Como
- **`package.json`:** `nuxt` 2.17.0 → 2.18.1, `vue`, `vue-template-compiler` e `vue-server-renderer` 2.7.14 → 2.7.16, `vue-tel-input` 5.15.0 → 5.16.0, `@mercadoeletronico/meweb-module` 2.30.117 → 2.30.126.
- **`yarn.lock`:** `vue-template-compiler` e `vue-server-renderer` resolvidos de novo para ficar na mesma versão do `vue`.

## Onde
me-login-hipster: `package.json` e `yarn.lock`

## Resultado / impacto
`yarn audit --summary` (low/moderate/high/critical): 24/74/91/2 (191) antes e 28/86/93/2 (209) depois. O total sobe porque o `yarn audit` conta cada caminho até o pacote, e o Nuxt 2.18 traz mais caminhos até `serialize-javascript` e `css-what`, que já tinham alerta. Contando cada alerta uma vez, são 75 antes e 73 depois: saem os 2 altos do `html-minifier` e nenhum alerta novo entra. `yarn install --frozen-lockfile`, `yarn eslint`, `yarn test` (36 suítes, 413 testes), `yarn build` e `yarn test:e2e` (68 testes) passam. Login, cadastro (com o campo de telefone fechado, aberto e preenchido) e recuperação de senha ficaram iguais antes e depois, em 1920x1080. Os alertas que sobram precisam de troca de major ou de `resolutions`, fora do escopo.

## Imagens
Prints no [MR !188](https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/188): sem mudança visual, só dependências.
