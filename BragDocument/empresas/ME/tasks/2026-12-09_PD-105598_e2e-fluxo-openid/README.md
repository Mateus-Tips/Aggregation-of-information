---
data: 2026-12-09
ticket: PD-105598
ticket_url: https://me.pro.mercadoe.rocks/pd-105598
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/86
projeto: SSO Hipster
tipo: testes
camada: [front]
---

# E2E do fluxo OpenID no me-sso-hipster

## Resumo
Cobri de ponta a ponta o formulário OpenID, no mesmo padrão do E2E do SAML ([PD-105399](../2026-12-04_PD-105399_e2e-fluxo-saml/README.md)). Os cenários conferem o que o usuário vê e o corpo enviado pra API, com a SSO API mockada.

## Problema
O fluxo OpenID não tinha E2E. Cadastro, edição e erro da API só eram testados à mão.

## Por que
Faz parte da rede de segurança da migração do me-sso-hipster pra Nuxt 4 / Vue 3.

## Como
- **`openId.spec.js`:**
  - cadastro de provider novo com cada método de autenticação (`ClientSecretPost` e `ClientSecretBasic`);
  - edição de um OpenID salvo (nome, client id e método);
  - erro da API no save, que mostra o aviso de erro e não o de sucesso.
- Cada cenário confere o corpo do `POST` e do `PUT /v1/providers/oidc`, sem nenhuma escrita em backend real ([PD-105331](../2026-12-03_PD-105331_playwright-mock-sso-api/README.md)).
- **Page object (`ssoPage.js`):** novo `openIdPage`, que abre a aba Open ID e escolhe o método pelo texto da opção em qualquer idioma.
- **README dos E2E:** layout com a spec nova.

## Onde
me-sso-hipster: `test/e2e/openId.spec.js`, `test/e2e/pages/ssoPage.js`, README dos E2E

## Resultado / impacto
SAML e OpenID agora têm E2E. Pra provar que os testes pegam bug, rodei com duas quebras de propósito: método sempre `ClientSecretPost` e erro da API tratado como sucesso. Os três cenários afetados falharam e o de `ClientSecretPost` continuou passando.

## Imagens
Sem prints (só testes).
