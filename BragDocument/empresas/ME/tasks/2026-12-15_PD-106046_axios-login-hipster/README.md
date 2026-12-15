---
data: 2026-12-15
ticket: PD-106046
ticket_url: https://me.pro.mercadoe.rocks/pd-106046
mr:
  - https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/178
projeto: Login Hipster
tipo: tech-debt
camada: [front]
---

# axios corrigido no Login Hipster

## Resumo
Subi o `axios` do me-login-hipster da 0.21.4 para a 0.36.0 (última da linha 0.x) via `resolutions`, e os advisories de axios zeraram. Os high do `yarn audit` caíram de 122 para 102.

## Problema
O `@nuxtjs/axios` e o `@mercadoeletronico/meweb-module` usavam o `axios` 0.21.4, com advisories abertos no `yarn audit`.

## Por que
Etapa 3 da limpeza de vulnerabilidades do Login Hipster, depois da [PD-105798](../2026-12-10_PD-105798_lockfile-vulnerabilidades-login-hipster/README.md) e da [PD-106045](../2026-12-15_PD-106045_minimatch-tmp-login-hipster/README.md). O `axios` 0.21 do `@nuxtjs/axios` estava na lista do que sobrou da primeira etapa.

## Como
- **`package.json` (`resolutions`):** `**/@nuxtjs/axios/axios` e `**/@mercadoeletronico/meweb-module/axios` em `^0.36.0`. O `@nuxtjs/axios` continua o mesmo, sem troca para axios 1.x. `me-toolkit` 2.79.0 mantido.
- **`yarn.lock`:** sobra uma cópia só de axios (0.36.0). Entram `follow-redirects@1.16.3` e `form-data@^4.0.6` como dependências do axios novo.
- **Análise do código:** o app não usa axios direto nem adapter customizado. Tudo passa por `$axios` (`$get`/`$post`/`$put`) e o `meweb-module` só faz `$axios.create()` + `setBaseURL`.
- **Pontos de atenção:** o `cookie-redirect.js` manda `Authorization: ''` e `baseURL: '/'` (testado local, o header vazio segue igual). Desde a 0.28 o axios não manda mais o cookie XSRF para outra origem por padrão, e o app não usa o XSRF do axios.
- **QA pedido no MR:** login (senha certa, errada e fluxo com SSO), cadastro com código por e-mail, recuperação de senha, convite (`/invitation`) e troca de conta (`/switch`).

## Onde
me-login-hipster: `package.json`, `yarn.lock`

## Resultado / impacto
`yarn audit --summary` (low/moderate/high/critical): 52/201/122/2 na develop para 50/174/102/2. Nenhum advisory de axios restante. Sem mudança visual. `yarn eslint`, `yarn test` (36 suites, 411 testes) e `yarn build` passam.

## Imagens
Sem prints (sem mudança visual).
