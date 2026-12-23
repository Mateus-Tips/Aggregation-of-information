---
data: 2026-12-23
ticket: PD-105780
ticket_url: https://me.pro.mercadoe.rocks/pd-105780
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/634
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [front, bff]
---

# Remover comentários do código do Partner Portal e barrar no lint

## Resumo
O portal deixou de ter comentários no código e o lint impede que eles voltem. Nenhum comportamento muda.

## Problema
O código tinha narração, títulos de seção, JSDoc que repetia o nome, histórico de card e justificativas longas em comentário.

## Por que
Regra nova para o portal: só fica comentário que explica uma restrição de fora dele (Hub, Keycloak, Kong, navegador, biblioteca, protocolo), no formato `// External: <restrição>`, em inglês e com até 3 linhas. O MR saiu da migração para o Nuxt 4 ([PD-106589](https://me.pro.mercadoe.rocks/pd-106589)) e entrou em `feature/PD-106589`, não na develop.

## Como
- **Lint:** plugin local `eslint-plugin-portal`, sem dependência nova, com `portal/no-comments` e `portal/comment-language`. Vale para script e template. Como o lint é gate no Jenkins, comentário novo quebra o build.
- **Testes:** `// Arrange`, `// Act` e `// Assert` continuam, só com a palavra. A explicação ao lado saiu.
- **`eslint-disable`:** os quatro que existiam saíram. As regras que eles desligavam não estão ativas nesses arquivos.
- **Docs:** regra nova no `AGENTS.md`, ajuste no guia de testes e emenda nas ADRs 045 e 046, que citavam comentários removidos.

## Onde
partner-portal: todo o código (script, template e style), configuração do ESLint, `AGENTS.md`, guia de testes e ADRs.

## Resultado / impacto
A AST de antes e de depois é igual nos 568 arquivos limpos (script, template e style). O Prettier juntou algumas linhas que o comentário mantinha separadas. Lint sem erros, 8.148 testes verdes e `yarn build` ok.

Limite: SCSS e `<style>` foram limpos, mas o ESLint não lê esses blocos. Ali a regra depende do review.

Relacionada: faz parte da migração [PD-106589](../2026-12-23_PD-106598_adr-docs-boot-check-partner-portal/README.md) (última etapa já registrada).
