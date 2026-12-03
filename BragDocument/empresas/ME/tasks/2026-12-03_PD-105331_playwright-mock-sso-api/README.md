---
data: 2026-12-03
ticket: PD-105331
ticket_url: https://me.pro.mercadoe.rocks/pd-105331
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/77
projeto: Login Hipster
tipo: testes
camada: [front]
---

# Playwright no lugar do Cypress, com a SSO API sempre mockada

## Resumo
Troquei o Cypress, que só tinha um teste placeholder, pelo Playwright, no mesmo modelo do partner-portal, como define a ADR-001 ([TASK-81929](../2026-11-30_TASK-81929_agents-md-adr-testes-hipster/README.md)). A SSO API fica sempre mockada: qualquer chamada fora do contrato faz o teste falhar, então nenhum teste grava num backend real.

## Problema
O me-sso-hipster não tinha E2E de verdade. O Cypress tinha um teste placeholder e puxava várias dependências de cobertura.

## Por que
A migração pra Nuxt 4 / Vue 3 precisa de E2E como rede de segurança, e os testes não podem gravar em backend real.

## Como
- **Build:** saíram o `cypress` e as dependências de cobertura que só ele usava (`@cypress/code-coverage`, `nyc`, `babel-plugin-istanbul`, `istanbul-lib-coverage`). Entrou o `@playwright/test`. O Jenkinsfile não mudou.
- **`playwright.config.js`:** roda o `yarn dev` como servidor, com os projetos `setup` e `chromium` usando `storageState`, e `data-cy` como test id.
- **`ssoApiMock.js`:**
  - mocka as rotas da tabela de contrato e o token;
  - registra método, URL e corpo de cada requisição;
  - nega por padrão o resto do host da API.
- **Fixture automática `ssoApi`:** todo teste já nasce com a API mockada e falha no fim se houver violação. Cada cenário escolhe o payload com `test.use`.
- **Sessão:** feita pelo bypass local do `meweb-module`, salva num arquivo fora do git.
- **Specs:**
  - smoke da página de SSO;
  - testes do próprio mock, incluindo a prova de que uma escrita sem mock faz o teste falhar.
- **Front:** só `data-cy` na página, nas abas SAML/Open ID e nos formulários. O comportamento não muda.
- **Docs:** `AGENTS.md`, `README.md` e `test/e2e/README.md`.

## Onde
me-sso-hipster: `package.json`, `playwright.config.js`, `test/e2e/` (mock, fixture, setup, specs), página de SSO (`data-cy`), docs

## Resultado / impacto
O repo tem uma base de E2E que nunca toca backend real. Rodando local:
- `yarn test:e2e`: 8/8;
- `yarn test`: 40/40;
- `yarn eslint` sem erros.

O que ficou pendente:
- O `GET /v1/sso` do trunk respondeu 500 nas tentativas de captura, então os três payloads (sem provider, SAML e OpenID) foram montados a partir do código e usam só `example.com`. Dá pra trocar por uma captura real quando o trunk voltar.
- Por enquanto o Playwright roda só local, como diz a ADR-001.

## Imagens
Página de SSO no smoke, com a SSO API mockada (payload SAML fictício).
![Smoke SSO](01-smoke-sso.png)
