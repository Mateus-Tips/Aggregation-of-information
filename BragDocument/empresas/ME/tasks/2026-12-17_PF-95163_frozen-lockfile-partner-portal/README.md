---
data: 2026-12-17
ticket: PF-95163
ticket_url: https://me.pro.mercadoe.rocks/pf-95163
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/606
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [infra]
---

# Build do partner-portal instala dependências com lockfile travado

## Resumo
O Jenkinsfile do partner-portal passou a rodar `yarn install --frozen-lockfile`, então o build falha se `package.json` e `yarn.lock` divergirem.

## Problema
O build instalava as dependências com `yarn install` sem travar o lockfile. Se `package.json` e `yarn.lock` divergissem, o yarn resolvia versões novas no build e elas iam para a imagem sem passar por MR.

## Por que
Nota de hardening da auditoria de segurança do me-login-hipster ([PF-94717](https://me.pro.mercadoe.rocks/pf-94717), tarefa pai). Mesma auditoria da [PF-94718](../2026-12-15_PF-94718_token-npm-login-hipster/README.md).

## Como
- **build/Jenkinsfile:** `installCommand` agora é `yarn install --frozen-lockfile`, igual ao me-login-hipster.

## Onde
partner-portal: `build/Jenkinsfile`

## Resultado / impacto
Com o lockfile atual a instalação passa e o `yarn.lock` não muda. O MR mergeou em 2026-12-17. A outra parte do card, no me-login-hipster (!181: `/metrics` e `v-html` no Feedback.vue), ainda está aberta; quando entrar, adicionar o link na lista `mr` desta task.

## Imagens
Sem prints (sem mudança visual).
