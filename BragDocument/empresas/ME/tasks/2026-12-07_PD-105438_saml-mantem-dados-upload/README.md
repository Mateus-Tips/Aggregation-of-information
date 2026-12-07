---
data: 2026-12-07
ticket: PD-105438
ticket_url: https://me.pro.mercadoe.rocks/pd-105438
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/83
projeto: SSO Hipster
tipo: bug
camada: [front]
---

# Formulário SAML mantém os dados depois do upload do metadata

## Resumo
Corrigi o bug que o E2E da [PD-105399](../2026-12-04_PD-105399_e2e-fluxo-saml/README.md) achou: o formulário SAML perdia o que foi digitado ao subir o XML de metadata. O OpenID tinha o mesmo problema e foi corrigido junto.

## Problema
Depois do upload do arquivo, o nome voltava ao valor salvo (ou ficava vazio) e a opção voltava pra URL. Com a URL vazia, o salvar ficava barrado.

## Por que
Sem a correção não dava pra cadastrar um provedor SAML só pelo upload do XML. O cenário E2E estava marcado com `test.fail()` esperando essa correção.

## Como
- **Front (`SamlForm`, `OpenIdForm`):** o watcher do provider na store deixou de ser profundo. Antes, gravar o arquivo na store disparava o watcher, que recarregava o formulário inteiro. Agora ele só recarrega quando a store troca o provider inteiro (ao carregar a página e depois de salvar).
- **Testes unitários:** um cenário em cada formulário digita o nome, escolhe Carregar Arquivo e envia o arquivo pelo campo da tela. Confere o nome, o campo de URL fora da tela, o arquivo listado e o corpo do salvar. Entrou o helper `uploadMetadataFile` em `mountForm.js`.
- **E2E (`saml.spec.js`):**
  - sai o `test.fail()` do cenário de upload e os passos que contornavam o bug;
  - o cenário de upload digita o nome antes e confere nome, opção marcada e arquivo listado;
  - novo cenário com o SAML já salvo: trocar o nome, subir o XML e salvar envia no `PUT` o nome novo, `metadataType: File` e o arquivo.

## Onde
me-sso-hipster: `SamlForm`, `OpenIdForm`, `SamlForm.spec.js`, `OpenIdForm.spec.js`, `mountForm.js`, `test/e2e/saml.spec.js`

## Resultado / impacto
O cadastro e a edição de SAML e OpenID por upload de arquivo funcionam sem perder o que foi digitado. Apagar o arquivo enviado também deixou de recarregar o formulário.

Rodando local, `yarn eslint` ficou sem erros, o Jest 53/53 e `yarn test:e2e` com 17 testes passando. Voltando o watcher profundo por um instante, os 4 cenários E2E de upload e os dois testes unitários novos falharam.

## Imagens
Provider novo depois do upload: nome mantido, Carregar Arquivo marcado e XML listado
![01-saml-novo-depois-do-upload](01-saml-novo-depois-do-upload.png)

Provider salvo, renomeado e depois o upload
![02-saml-salvo-renomeado-depois-do-upload](02-saml-salvo-renomeado-depois-do-upload.png)
