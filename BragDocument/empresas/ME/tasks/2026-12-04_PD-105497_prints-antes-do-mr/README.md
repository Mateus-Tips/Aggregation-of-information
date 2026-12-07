---
data: 2026-12-04
ticket: PD-105497
ticket_url: https://me.pro.mercadoe.rocks/pd-105497
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/570
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [front]
---

# MR de tela já abre com os prints

## Resumo
O `AGENTS.md` e o template de MR do partner-portal agora deixam claro que um MR que muda tela já abre com os prints. Placeholder e "prints depois" não valem mais.

## Problema
MRs que mudavam tela abriam com a seção Evidências marcada como pendente, prometendo os prints pra depois da validação em trunk. Print anexado depois de abrir o MR não ajuda o review.

## Por que
O review precisa ver a tela no momento em que o MR abre.

## Como
- **`AGENTS.md` (Commits and merge requests):**
  - MR que muda tela abre com um print por tela e por estado alterado;
  - "pendente", "prints depois" ou uma lista do que vai ser mostrado não valem;
  - se o backend ainda não foi publicado, os prints são tirados com `yarn dev` e o BFF apontando pra upstream local ou mock;
  - se não dá pra chegar na tela, o MR não abre e o bloqueio é reportado.
- **Template de MR (`Default.md`):** o comentário da seção Evidências diz que os prints entram antes de abrir o MR e que placeholder não vale.

## Onde
partner-portal: `AGENTS.md`, `.gitlab/merge_request_templates/Default.md`

## Resultado / impacto
Todo MR de tela chega no review com a evidência visual, inclusive os abertos por agente.

Um check automático ficou fora do escopo. O Jenkins não lê a descrição do MR. Um job no GitLab CI precisaria de token, teria o limite de 2700 caracteres na variável da descrição e exigiria rerun manual depois de anexar os prints.

## Imagens
Sem prints (só documentação).
