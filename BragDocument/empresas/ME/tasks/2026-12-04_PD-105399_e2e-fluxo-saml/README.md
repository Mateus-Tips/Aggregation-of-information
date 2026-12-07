---
data: 2026-12-04
ticket: PD-105399
ticket_url: https://me.pro.mercadoe.rocks/pd-105399
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/81
projeto: SSO Hipster
tipo: testes
camada: [front]
---

# E2E do fluxo SAML no me-sso-hipster

## Resumo
Cobri o fluxo do provedor SAML com testes E2E no Playwright, usando o mock da SSO API que bloqueia qualquer escrita real ([PD-105331](../2026-12-03_PD-105331_playwright-mock-sso-api/README.md)). Os testes acharam um bug no cadastro por upload de XML.

## Problema
O fluxo SAML não tinha E2E. Cadastro, upload de metadata, edição e erros só eram testados à mão.

## Por que
Faz parte da rede de segurança da migração pra Nuxt 4 / Vue 3, definida na ADR-001.

## Como
- **Cenários (`saml.spec.js`).** Cada um confere o que o usuário vê e o método, a URL e o corpo enviados à API:
  - cadastro por URL de metadata;
  - upload do XML, com multipart `File` e `ProviderType=Saml`;
  - cadastro por upload, marcando de novo a opção de upload;
  - cadastro por upload direto, marcado com `test.fail()` por causa do bug;
  - edição com `PUT`, sem nenhum `POST`;
  - erro da API;
  - nome vazio: aparece a mensagem de obrigatório e nada é enviado.
- **Page object (`ssoPage.js`):**
  - acessa o formulário por `data-cy`, papel ou nome acessível;
  - o `anyLocale(chave)` aceita o texto em qualquer um dos 6 idiomas;
  - se a chave não existir, o helper lança erro, pra nenhum teste passar sem conferir nada.
- **Payload novo:** SSO ligado e nenhum provedor salvo, que é o ponto de partida do cadastro.
- **Front:** só `data-cy`, nas mesmas linhas da [PD-105344](../2026-12-03_PD-105344_testes-contrato-sso-formularios/README.md), então os dois MRs entraram sem conflito.

## Onde
me-sso-hipster: `test/e2e/saml.spec.js`, `test/e2e/pages/ssoPage.js`, payload `ssoSettingsEnabledNoProvider.json`, `SamlForm`, `MetadataSwitch` e `SsoForm` (`data-cy`)

## Resultado / impacto
Rodando local, `yarn test:e2e` passou 16 testes, o Jest 40/40, e o `yarn eslint` ficou sem erros.

Pra conferir que os testes pegam erro de verdade, troquei por um instante o `ProviderType`, o id do `PUT` e o nome do arquivo. Os cenários correspondentes falharam.

**Bug encontrado:** depois do upload do XML, o formulário volta sozinho pra opção URL. O watcher profundo de `saml` recarrega o modelo a partir da store e o tipo volta a ser `Url`. Com a URL vazia, o salvar fica barrado. O cenário ficou com `test.fail()`: quando o bug for corrigido, o Playwright acusa e basta tirar a marcação. A correção entrou na [PD-105438](../2026-12-07_PD-105438_saml-mantem-dados-upload/README.md).

## Imagens
Sem prints (no front, só atributos `data-cy`).
