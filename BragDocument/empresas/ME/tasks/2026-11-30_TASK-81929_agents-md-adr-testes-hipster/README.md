---
data: 2026-11-30
ticket: TASK-81929
ticket_url: https://me.pro.mercadoe.rocks/task-81929
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/76
projeto: Login Hipster
tipo: tech-debt
camada: [front]
---

# `AGENTS.md` e ADR de testes no me-sso-hipster

## Resumo
Preparei o me-sso-hipster pra trabalhar com agentes de IA e pra futura migração pra Nuxt 4 / Vue 3. Entraram o guia pra agentes (`AGENTS.md`) e a primeira ADR, sobre a estratégia de testes. O código da aplicação não mudou.

## Problema
O repo não tinha guia pra agentes nem ADR. O Jest também pegava specs de E2E e de worktrees.

## Por que
A migração pra Nuxt 4 / Vue 3 precisa de testes como rede de segurança, e trabalhar com agentes precisa das regras escritas no repo. Esta task faz parte da [TASK-81928](https://me.pro.mercadoe.rocks/task-81928).

## Como
- **`AGENTS.md`:** stack, fluxo de dados, contrato da SSO API, regras de teste (o objetivo é confiança, não cobertura) e regras de commit e MR.
- **`docs/adr`:** índice, template e a ADR-001, com a estratégia de testes como rede de segurança pra migração.
- **`jest.config.js`:** o `testMatch` ficou restrito a `test/unit`, e o `.claude/` é ignorado.
- **Outros ajustes:**
  - script `lint:fix` no `package.json`;
  - artefatos de teste e de agentes no `.gitignore`;
  - Node 24 no README.

## Onde
me-sso-hipster: `AGENTS.md`, `docs/adr/`, `jest.config.js`, `package.json`, `.gitignore`, README

## Resultado / impacto
O repo tem regras escritas pra agentes e uma estratégia de testes definida antes da migração. O Jest roda só os testes unitários.

## Imagens
Sem prints (só documentação e config).
