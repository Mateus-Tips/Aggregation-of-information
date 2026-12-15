---
data: 2026-12-15
ticket: PF-94718
ticket_url: https://me.pro.mercadoe.rocks/pf-94718
mr:
  - https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/179
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/597
projeto: Login Hipster
tipo: tech-debt
camada: [infra]
---

# Token npm removido do `.npmrc` do Login Hipster

## Resumo
Tirei o `_authToken` do registry npm que estava versionado no `.npmrc` do me-login-hipster. O build segue autenticando no Nexus com o token que já vem na imagem do Jenkins.

## Problema
O token estava no `.npmrc` do repo, então ia para o histórico do git e para a imagem Docker (`COPY . /app/`).

## Por que
Achado da auditoria de segurança do me-login-hipster ([PF-94717](https://me.pro.mercadoe.rocks/pf-94717), tarefa pai). Mesma auditoria da [PF-94719](../2026-12-09_PF-94719_escape-username-repetido/README.md).

## Como
- **`.npmrc`:** removida a linha do `_authToken`. Ficou só o mapeamento do scope `@mercadoeletronico` para o `npm-group`.
- **Build:** a autenticação no Nexus vem da imagem `node-24-build` do Jenkins, que traz o `.npmrc` com token em `/root/.npmrc`.

## Onde
me-login-hipster: `.npmrc`

## Resultado / impacto
O token não vai mais em imagem nova. Remover do repo não invalida o token: ele continua no histórico e nas imagens antigas. A revogação no Nexus fica com o SRE, depois que este MR e o do partner-portal (!597) passarem no pipeline. O pipeline dos dois passou.

O partner-portal !597 também mergeou em 2026-12-15: removeu o `_authToken` do `.npmrc` e trocou o `Dockerfile` de `node:24-alpine` + `yarn install` por `node-24-runtime` (distroless), mesmo formato do me-login-hipster ([PD-93323](https://me.pro.mercadoe.rocks/pd-93323)). Isso muda como o app sobe em todos os ambientes. Teste local: `yarn build`, build da imagem e container respondendo HTTP 200 na 8080.

## Imagens
Sem prints (sem mudança visual).
