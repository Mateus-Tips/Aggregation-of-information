---
data: 2026-12-03
ticket: PD-105344
ticket_url: https://me.pro.mercadoe.rocks/pd-105344
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/80
projeto: Login Hipster
tipo: testes
camada: [front]
---

# Testes unitários focados no contrato da SSO API e na validação dos formulários

## Resumo
Reorganizei os testes unitários do me-sso-hipster pra proteger o que importa na migração pra Nuxt 4 / Vue 3, como define a ADR-001 ([TASK-81929](../2026-11-30_TASK-81929_agents-md-adr-testes-hipster/README.md)): o contrato com a SSO API e as regras de validação dos formulários. Os testes que só repetiam a implementação saíram.

## Problema
Parte dos testes só repetia a implementação, como listas fixas e getters sem regra. A validação de `SamlForm` e `OpenIdForm` não era testada pelo DOM.

## Por que
Na migração, o que tem que continuar igual é o contrato com a API e o que a pessoa vê no formulário. Testes presos à implementação quebrariam sem motivo.

## Como
- **`provider.spec.js`:** um caso por operação da tabela de contrato (`test.each`), conferindo método, URL e corpo. No upload, confere o multipart com `File` e `ProviderType`.
- **`authentication.spec.js`:** a troca de token e o que acontece no sucesso e na falha.
- **Testes enxugados:**
  - o `breadcrumb.spec.js` saiu;
  - nos getters ficou só o `getProviderId`;
  - o `utils.spec.js` virou duas tabelas `test.each`.
- **`SamlForm` e `OpenIdForm`:** os testes preenchem os campos, clicam em Salvar e conferem:
  - a mensagem visível;
  - o botão desabilitado com o SSO desligado;
  - a chamada ao service.
  - Cobrem campos obrigatórios, alias gerado pelo nome, URL ou arquivo de metadata, confirmação cancelada e erro da API.
- **`mountForm.js`:** monta o formulário com o me-toolkit e o store `sso` reais e carrega o CSS do Bootstrap, pra "mensagem visível" ser de verdade no jsdom.
- **`jest.config.js`:** o Jest passa a transformar o me-toolkit, que é publicado só como ESM.
- **Front:** só `data-cy` nos campos e no botão Salvar.
- **Sem acoplamento à implementação:** nenhum teste usa `wrapper.vm` nem chama método de componente.

## Onde
me-sso-hipster: `test/unit` (services, store, utils, componentes de formulário, `mountForm.js`), `jest.config.js`, formulários SAML e OpenID (`data-cy`), `AGENTS.md`

## Resultado / impacto
Os unitários passam a proteger o contrato e a validação, e não o jeito como o código foi escrito. Rodando local, `yarn test` passou 51/51, também com `--coverage`, e o `yarn eslint` ficou sem erros.

Pra conferir que os testes pegam bug de verdade, tirei por um instante o `required` do nome e o tratamento do cancelamento no `SamlForm`. Os testes correspondentes falharam.

## Imagens
Sem prints (no front, só atributos `data-cy`).
