---
data: 2026-12-11
ticket: PD-105824
ticket_url: https://me.pro.mercadoe.rocks/pd-105824
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/87
projeto: SSO Hipster
tipo: bug
camada: [front]
---

# Formulário OpenID libera o salvar depois de corrigir campo obrigatório

## Resumo
No formulário OpenID, o erro de campo obrigatório não sumia depois de preencher o campo e o salvar continuava barrado. Corrigi a reatividade do model e o select de método passou a mostrar o nome da opção.

## Problema
Depois do erro em Client ID, Client Secret ou método de autenticação, preencher o campo não tirava o erro e o provider não salvava. Num provider já salvo, o select de método mostrava `ClientSecretPost` em vez do nome da opção.

## Por que
Bug achado na cobertura de testes do SSO Hipster (B9), junto do [E2E do OpenID](../2026-12-09_PD-105598_e2e-fluxo-openid/README.md).

## Como
- **OpenIdForm:** `clientId`, `clientSecret` e `clientAuthMethod` passam a existir no `model` desde o `data`. Antes eram criados só no `populateModel`, e no Vue 2 um campo criado depois não é reativo, então o vuelidate ficava com o resultado da primeira validação. O model do SAML não mudou.
- **OpenIdAuthMethodSelect:** o `me-select` recebe o objeto da opção em vez do id, então mostra o nome. O evento pro formulário continua mandando só o id, e o corpo enviado pra API não muda.
- **Unitários:** cada campo obrigatório é corrigido depois do erro e o teste confere que o erro some e o salvar chama a API. Dois testes conferem o nome do método, no provider salvo e depois da escolha. Novo helper `chooseSelectOption`.
- **E2E:** cenário que salva com os três campos vazios, confere os erros, preenche e salva, conferindo o corpo do `POST /v1/providers/oidc`.

## Onde
me-sso-hipster: `OpenIdForm`, `OpenIdAuthMethodSelect`, testes unitários e E2E do OpenID

## Resultado / impacto
O usuário corrige o campo e salva o provider OpenID normalmente, e vê o nome do método de autenticação. `yarn eslint`, `yarn test` (83 testes) e `yarn test:e2e` (22 cenários) passam; sem a correção, os três unitários novos e o cenário E2E novo falham.

## Imagens
Prints do MR, com a SSO API simulada:
- [Erro de obrigatório ao salvar vazio](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/uploads/6bd56775bb4f602e014a582a86190e71/1-erro-obrigatorio.png)
- [Campos corrigidos, erros somem](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/uploads/de7140acfd012f1e2c73c2f428f93dd4/2-campos-corrigidos.png)
- [Provider salvo com o nome do método](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/uploads/b8cdfe0b7a58ec84c581a1f3132e642c/3-salvo-metodo.png)
