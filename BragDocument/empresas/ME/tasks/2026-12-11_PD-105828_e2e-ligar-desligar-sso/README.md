---
data: 2026-12-11
ticket: PD-105828
ticket_url: https://me.pro.mercadoe.rocks/pd-105828
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/88
projeto: SSO Hipster
tipo: testes
camada: [front]
---

# E2E de ligar e desligar o SSO

## Resumo
Cobri com E2E o botão Ativo da tela de SSO: ligar, desligar e o que a tela faz quando a SSO API falha.

## Problema
O liga e desliga do SSO não tinha teste E2E. Uma regressão no envio do `providerId` ou no retorno do botão depois de erro passaria sem ninguém ver.

## Por que
Faz parte da cobertura de testes do SSO Hipster (B4), na mesma linha do [Playwright com mock da SSO API](../2026-12-03_PD-105331_playwright-mock-sso-api/README.md), do [E2E do SAML](../2026-12-04_PD-105399_e2e-fluxo-saml/README.md) e do [E2E do OpenID](../2026-12-09_PD-105598_e2e-fluxo-openid/README.md).

## Como
- **`test/e2e/ssoToggle.spec.js`:** quatro cenários. Ativar com um provider salvo envia `POST /v1/sso/enable` com `{ providerId }` e a tela fica com o SSO ligado. Desativar envia `POST /v1/sso/disable`. Se a API falhar ao ativar ou ao desativar, a tela mostra o erro e o botão volta pra posição de antes.
- **`ssoApiMock.js`:** depois de ativar ou desativar, a tela busca de novo o `GET /v1/sso`, e o mock agora devolve o estado novo, como a API real faria. Também exporta `failureDetail`, o texto de erro que a tela mostra.
- **Page object:** botão Ativo, alerta de SSO desligado e a ação de ligar ou desligar.
- **`src/pages/index.vue`:** só o `data-cy="sso-enabled-toggle"` no botão.

## Onde
me-sso-hipster: `test/e2e/`, `src/pages/index.vue`

## Resultado / impacto
Sem mudança de comportamento. `yarn eslint` sem erros, `yarn test` 78 de 78 e `yarn test:e2e` 25 de 25. Os testes de erro falham se a tela deixar de voltar o botão, e o de ativar falha se o `providerId` não for enviado.

## Imagens
Prints do MR, com a SSO API simulada:
- [SSO desligado antes de ativar](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/uploads/5dbf998f68fc36f55c924da2a406291a/1-sso-desligado.png)
- [Depois de ativar](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/uploads/011192d91597d04d31d3cd2b58ed5926/2-sso-ativado.png)
- [API falha ao ativar](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/uploads/21267eb9d9da9f659dde5aff22e51386/3-erro-ao-ativar.png)
- [Depois de desativar](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/uploads/2f78d55411553bd73e4c886ad83a5210/4-sso-desativado.png)
