---
data: 2026-12-09
ticket: PF-94719
ticket_url: https://me.pro.mercadoe.rocks/pf-94719
mr:
  - https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/173
projeto: Login Hipster
tipo: bug
camada: [front]
---

# Escape do `username` repetido na URL do login

## Resumo
Fechei uma brecha de XSS achada na auditoria de segurança ([PF-94717](https://me.pro.mercadoe.rocks/pf-94717)): com o `username` repetido na URL, o valor chegava como array e escapava do escape do i18n. Agora ele sempre vira string antes.

## Problema
As telas `/email`, `/password/success` e `/password/error` mostram o `username` da URL num texto renderizado com `v-html`. Com o parâmetro repetido (`?username=a&username=b`), o vue-router entregava um array, e o `escapeParameterHtml` do vue-i18n não escapava, porque só escapa strings. O formulário de reset de senha lia o mesmo parâmetro e mandava um array em `userIdentification` pra API.

## Por que
Achado da auditoria de segurança do login. Texto da URL dentro de `v-html` sem escape abre espaço pra injeção de HTML.

## Como
- **Páginas `email.vue`, `password/error.vue` e `password/success.vue`:** leitura do `username` com `String(query.username ?? '')`.
- **`PasswordResetForm.vue`:** mesmo tratamento ao preencher o campo com o `username` da query.
- **Testes:** um caso por página e um no `PasswordResetForm` com `username` repetido na query, garantindo que o valor chega como string.

## Onde
me-login-hipster: `email.vue`, `password/error.vue`, `password/success.vue`, `PasswordResetForm.vue`

## Resultado / impacto
O escape do i18n sempre roda nessas telas, e a API de reset deixa de receber array. Pra um `username` normal o texto continua igual.

Mesmo tipo de cuidado com XSS da [MW-91677](../2026-10-20_MW-91677_xss-a11y-sso-troca-conta-email/README.md).

## Imagens
Sem prints (sem mudança visual).
