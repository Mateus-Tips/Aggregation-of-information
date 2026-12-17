---
data: 2026-12-17
ticket: PF-95163
ticket_url: https://me.pro.mercadoe.rocks/pf-95163
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/606
  - https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/181
projeto: Partner Portal (iPaaS) e Login Hipster
tipo: tech-debt
camada: [front, infra]
---

# Hardening da auditoria: /metrics fechado, texto sem v-html e lockfile travado

## Resumo
Três notas de hardening da auditoria do me-login-hipster foram fechadas: `/metrics` responde 404 pelo ingress, o Feedback.vue deixou de usar `v-html` e o build do partner-portal roda `yarn install --frozen-lockfile`.

## Problema
O build instalava as dependências com `yarn install` sem travar o lockfile. Se `package.json` e `yarn.lock` divergissem, o yarn resolvia versões novas no build e elas iam para a imagem sem passar por MR. No me-login-hipster, `/metrics` era alcançável pelo ingress e o Feedback.vue renderizava a mensagem de erro com `v-html`.

## Por que
Notas de hardening da auditoria de segurança do me-login-hipster ([PF-94717](https://me.pro.mercadoe.rocks/pf-94717), tarefa pai). Mesma auditoria da [PF-94718](../2026-12-15_PF-94718_token-npm-login-hipster/README.md). Nenhuma era explorável hoje; a ideia foi fechar a porta antes que uma mudança futura abra.

## Como
- **partner-portal, build/Jenkinsfile (!606):** `installCommand` agora é `yarn install --frozen-lockfile`.
- **me-login-hipster (!181):** `/metrics` responde 404 quando a requisição chega pelo ingress (`x-forwarded-for`), igual ao partner-portal; o Prometheus raspa direto o Service, então scrape e dashboards seguem iguais. A mensagem de erro do Feedback.vue é renderizada como texto em vez de `v-html` (hoje só recebe chaves i18n fixas, a tela não muda), com teste novo.

## Onde
partner-portal: `build/Jenkinsfile`. me-login-hipster: `/metrics`, `Feedback.vue`.

## Resultado / impacto
Com o lockfile atual a instalação passa e o `yarn.lock` não muda. Os dois MRs mergearam em 2026-12-17 (!606 e !181).

## Imagens
Sem prints (sem mudança visual).
