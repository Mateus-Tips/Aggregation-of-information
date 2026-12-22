---
data: 2026-12-22
ticket: PD-106593
ticket_url: https://me.pro.mercadoe.rocks/pd-106593
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/625
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front]
---

# Plugins de compatibilidade Nuxt 4 e store em Pinia no Partner Portal

## Resumo
As páginas do Partner Portal continuam usando `$auth`, `$axios`, `$meToast`, `$meModal`, `$i18n` e `$pusher` como hoje, agora sobre Nuxt 4, Nuxt UI, vue-i18n 11 e a sessão no servidor. O Vuex virou Pinia. É a etapa 4 da migração Nuxt 4 / Vue 3.

## Problema
Os plugins e o Vuex do Nuxt 2 não rodam no Nuxt 4, e as telas dependem desses nomes.

## Por que
Etapa 4 da migração ([PD-106589](https://me.pro.mercadoe.rocks/pd-106589)), depois da [PD-106592](../2026-12-22_PD-106592_login-sessao-servidor-partner-portal/README.md) (base deste MR). Manter a mesma API evita reescrever as telas antes da etapa 7. O MR entrou na branch `feature/PD-106589`.

## Como
- **Stores (`src/stores/`):** `app`, `organization` e `workflowParameter` em Pinia, com os mesmos nomes de state, getters e actions. `src/store/` saiu.
- **`02.i18n`:** 6 idiomas em modo legacy, `tc` mantido (o vue-i18n 11 removeu) e idioma seguindo a store. O `|` das mensagens de nome de header foi escapado, porque o vue-i18n 11 cortaria o texto.
- **`03.auth` e `04.axios`:** `$auth` com usuário, login, logout e renovação pelas rotas `/api/auth/*`, sem token no browser; na subida apaga só as chaves `auth.*` do `localStorage`. Um 401 renova a sessão uma vez para todas as chamadas em paralelo e repete cada uma; refresh com 503 não desloga; 401 de novo depois de renovar faz logout, uma vez só.
- **`05.toast-modal` e `ConfirmModal.vue`:** `$meToast` e `$meModal.confirm` com o mesmo contrato, sobre Nuxt UI, incluindo a confirmação por código.
- **`06.formatters`:** `$phone`, `$cnpj`, `$uppercase`, `$cutText`, `$formatDate`, `$formatDateSeconds`, `v-me-tooltip`, `v-me-mask`, `vue-json-pretty` e o campo de telefone (`vue-tel-input` 9). O campo não consulta mais `ip2c.org` para achar o país: começa no Brasil.
- **`07.pusher` e `08.gtm`:** mesma configuração de hoje; sem chave do Pusher ou id do GTM o app sobe sem eles.
- **Middlewares:** `auth.global` leva visitante para `/login?returnTo=` e mostra erro 503 se o Keycloak estiver fora. `developer` leva para `/unauthorized`.
- **Testes:** specs dos plugins, stores, middlewares e diretivas, mais 7 specs antigos que voltaram a passar, incluídos no Jenkinsfile.

## Onde
partner-portal: `src/stores/`, plugins `02` a `08`, `ConfirmModal.vue`, middlewares `auth.global` e `developer`, locales, `Jenkinsfile`. Removidos: `src/store/`, `src/mixins/formatters.js` e os plugins do Nuxt 2 substituídos.

## Resultado / impacto
Etapa sem tela do portal (as telas só voltam a renderizar na etapa 7); os prints são de uma página de teste local. Comando do Jenkinsfile com cobertura: 243 arquivos, 4176 testes passando. Suíte inteira comparada por nome de teste com a base: nenhum teste passou de verde para vermelho; 142 arquivos falhando contra 152 na base (telas e componentes Vue 2 das próximas etapas). Browser com `/api/auth/*` falso: 28 de 28 checagens. Lint sem erro, 0 high no audit. Não provado: login, refresh, logout e troca de organização contra o Keycloak real (a prova do servidor está na PD-106592) e as telas reais. Pontos que ficam para as etapas 6 e 7: `PhoneInput.vue` ainda usa `@input` (virou `@on-input`), `middleware` em layout não existe no Nuxt 4, `v-me-tooltip` usa `title` nativo e `logger.js` é CommonJS.

## Imagens
Prints no upload do MR (página de teste local; o verde é a cor padrão do Nuxt UI):
- [toasts](https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/625) (`/uploads/25b01acf9cdb6066e3039c2798267580/toasts.png`)
- confirmação simples (`/uploads/3887f95e844d7d7eb16cb05ec894a3be/confirm.png`)
- confirmação por código em 390 px (`/uploads/fa2299915e6c9165e20ae9ae86d0df18/code-mobile.png`)
- erro 503 com Keycloak fora (`/uploads/fd94ac9ad6d28684d7c957ea3ba54bc8/me503.png`)
- campo de telefone com lista de países (`/uploads/0ac40b6306b0a0edbde408b86aa7153b/phone.png`)
