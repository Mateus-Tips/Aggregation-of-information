---
data: 2026-12-23
ticket: PF-95210
ticket_url: https://me.pro.mercadoe.rocks/pf-95210
mr:
  - https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/182
projeto: Login Hipster
tipo: bug
camada: [front]
---

# Reenviar do reset de senha usa o login digitado

## Resumo
O formulário de reset de senha do me-login-hipster agora mantém o login digitado na query. O e-mail mascarado que a API devolve vai só para a tela de sucesso.

## Problema
O me-login-api passa a devolver o e-mail mascarado no reset de senha. O formulário trocava o `username` da query pelo e-mail da resposta, então o reenviar mandaria o valor mascarado e falharia.

## Por que
Parte da auditoria de segurança do me-login-hipster ([PF-94717](https://me.pro.mercadoe.rocks/pf-94717), tarefa pai). Acompanha o card da API, [PF-95164](https://me.pro.mercadoe.rocks/pf-95164) (me-login-api !248, ainda não mergeado).

## Como
- **`PasswordResetForm.vue`:** mantém o `username` digitado na query e manda o e-mail da resposta em `email` quando ele é diferente.
- **`password/success.vue`:** mostra `email` quando existe, senão o `username`. O reenviar continua usando `username`.
- **Testes:** specs do form e da página de sucesso, e o e2e de senha com mock de e-mail mascarado e cenário novo de reenviar.

## Onde
me-login-hipster: `PasswordResetForm.vue`, `password/success.vue`, specs e e2e de senha.

## Resultado / impacto
O reenviar funciona com a API atual e com a nova (e-mail mascarado), porque o front só para de sobrescrever o login digitado. Precisa subir antes ou junto com o me-login-api !248.

## Imagens
Sem prints (sem mudança visual).
