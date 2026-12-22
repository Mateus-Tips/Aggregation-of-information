---
data: 2026-12-22
ticket: PD-106592
ticket_url: https://me.pro.mercadoe.rocks/pd-106592
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/622
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [bff]
---

# Login com sessão no servidor no Partner Portal

## Resumo
O login do Partner Portal saiu do `@nuxtjs/auth-next` (token no `localStorage`) e virou sessão no servidor: o Nitro faz o fluxo OIDC com o Keycloak e guarda os tokens num cookie `HttpOnly` selado. É a etapa 3 da migração Nuxt 4 / Vue 3.

## Problema
No Nuxt 2 o token ficava no `localStorage` do browser, legível por qualquer JavaScript da página. O `@nuxtjs/auth-next` não existe no Nuxt 4.

## Por que
Etapa 3 da migração ([PD-106589](https://me.pro.mercadoe.rocks/pd-106589)), depois da [PD-106591](../2026-12-21_PD-106591_bff-express-dentro-do-nitro/README.md). O MR entrou na branch `feature/PD-106589`. Nada vai para trunk antes do MR final dessa branch.

## Como
- **Rotas `server/routes/api/auth/`:** `login` (PKCE S256, state e nonce, transação em `pp_oidc_tx.<state>` por 10 min), `callback` (confere state, nonce, `iss`, `aud` e `sub`, grava a sessão, expira os cookies `auth.*` do Nuxt 2 e volta para o `returnTo`, só path interno), `refresh` (204, 401 só com `invalid_grant`, 503 se o Keycloak falhar), `logout` (revoga no Keycloak) e `me` (mesmo formato do antigo `/api/auth/userInfo`).
- **Sessão (`server/utils/session.js`):** selada em AES-256-GCM com `NUXT_OIDC_ENC_KEY`, dividida em cookies `pp_session.N` de até 3800 caracteres. Refresh automático com menos de 60 s para vencer, e refresh simultâneo faz uma chamada só ao Keycloak. Erro transitório do Keycloak não desloga (503). Em https os cookies levam `__Host-`.
- **Middlewares:** `03.csrf.js` recusa com 403 método que muda estado fora da própria origem. `05.session-bearer.js` apaga o `Authorization` vindo do cliente e injeta o Bearer da sessão só nas rotas que o BFF reconhece, então só a sessão autentica. Os handlers do BFF e o `verifyToken` não mudam.
- **`server/utils/oidc.js` e `loginProfile.js`:** endpoints a partir de `PORTAL_AUTH_REALM`, id_token validado com `jose`, timeout de 5 s no Keycloak. A auditoria de login segue com os mesmos campos e não trava o login se falhar.
- **Removidos:** `src/api/auth.js` (`/token`, `/authorization`, `/userInfo` e `/logout` antigos) e seus 2 specs, portados para `tests/unit/server/authRoutes.spec.js`.

## Onde
partner-portal: `server/routes/api/auth/`, `server/utils/` (`session`, `oidc`, `loginProfile`), `server/middleware/` (`03.csrf`, `05.session-bearer`), `src/services/grpcs/user-grpc-service.js`, `src/api/metrics.js`, `.env.example`.

## Resultado / impacto
Nenhum token chega ao JavaScript do browser. Vitest nas pastas portadas: 217 arquivos, 3922 testes passando; lint sem erro; `yarn audit --level high` com 0 high. O MR saiu de Draft depois da prova com login real em 2026-12-22 (portal local contra o Keycloak do trunk, com OTP): `/api/auth/me` 200 sem token no corpo, cookie de sessão fora do `document.cookie`, `POST /api/auth/refresh` 204 inclusive com 4 chamadas ao mesmo tempo, troca de organização mudando o tenant (organização de fora da lista responde 403), Integration Hub e gRPC aceitando a sessão e, depois do logout, `/me`, refresh e API respondendo 401. Não provado localmente: a auditoria de login (ME-Audit só dentro do cluster) e as APIs do Pusher, a conferir no primeiro deploy em trunk. Falta `NUXT_OIDC_ENC_KEY` por ambiente no cofre/helm (etapa 9). O front que ainda usa `$auth` e `localStorage` é portado nas etapas 4 e 6 (a 4 está na [PD-106593](../2026-12-22_PD-106593_plugins-compatibilidade-nuxt4-partner-portal/README.md)).

## Imagens
Sem prints: etapa sem tela.
