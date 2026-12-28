---
data: 2026-12-28
ticket: PD-106696
ticket_url: https://me.pro.mercadoe.rocks/pd-106696
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/96
projeto: SSO Hipster
tipo: bug
camada: [front]
---

# Corrigir perda de edição e método de autenticação no toggle do SSO

## Resumo
Corrigi a tela de configuração de SSO: ativar ou desativar não apaga mais o que foi digitado, e limpar o método de autenticação no OpenID passou a exigir o campo em vez de manter o valor antigo.

## Problema
Três problemas achados em revisões anteriores:
1. Ativar ou desativar o SSO apagava o que estava digitado e ainda não salvo.
2. No formulário OpenID, limpar o método de autenticação dava erro e o método antigo continuava valendo.
3. Em inglês, o aviso de desativação mostrava a chave `sso.disable`. A frase já estava na `develop` (PD-105828), então aqui entrou só o teste que fixa isso.

## Por que
Perda de dados digitados e um método de autenticação que não podia ser removido eram falhas de uso reais da tela, achadas nas revisões do SSO Hipster.

## Como
- **`src/pages/index.vue`:** ao ativar ou desativar, a tela só mostra o aviso e atualiza a chave. Não busca o `GET /v1/sso` de novo, que trocava o provider inteiro e recarregava o formulário. O recarregamento depois de salvar continua igual.
- **`OpenIdAuthMethodSelect.vue`:** ao limpar o campo, o formulário recebe vazio, então o salvar mostra "Campo obrigatório" e não envia o método antigo.
- **Testes:** `test/unit/pages/index.spec.js` (novo: campos mantidos ao desativar e frase em inglês no aviso), `test/unit/components/OpenIdForm.spec.js` (limpar o método) e `test/e2e/ssoToggle.spec.js` (campo digitado mantido; os cenários deixam de esperar a recarga que não existe mais).

## Onde
me-sso-hipster: `src/pages/index.vue`, `OpenIdAuthMethodSelect.vue` e testes unitários e E2E.

## Resultado / impacto
Desativar o SSO mantém o que foi digitado, e o método de autenticação limpo cai na validação de campo obrigatório. `yarn lint:fix` e `yarn eslint` ok, `yarn test` com 8 suítes e 87 testes passando, `yarn test:e2e` com 33 passando (API do SSO simulada). A API continua sendo a fonte do estado do SSO no carregamento da página. Rollback: reverter o MR.

## Imagens
Prints no [MR !96](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/96), seção Evidências (toggle mantendo o digitado e campo obrigatório ao limpar o método).
