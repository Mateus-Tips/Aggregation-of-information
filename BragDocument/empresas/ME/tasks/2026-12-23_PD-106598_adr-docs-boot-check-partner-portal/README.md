---
data: 2026-12-23
ticket: PD-106598
ticket_url: https://me.pro.mercadoe.rocks/pd-106598
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/632
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [bff, infra]
---

# ADR, docs e conferência no boot do Partner Portal em Nuxt 4

## Resumo
Última etapa da migração para Nuxt 4: documentação, `.env.example` atualizado e uma conferência no boot que faz o servidor encerrar se faltar rota do BFF ou configuração do login.

## Problema
O servidor novo abria a porta sem saber se as rotas do BFF e a configuração do login estavam completas. No Nuxt 2, config faltando derrubava o deploy; no Nitro isso não acontecia. A documentação e o `.env.example` ainda falavam do estado antigo.

## Por que
Etapa 9 da migração ([PD-106589](https://me.pro.mercadoe.rocks/pd-106589)), depois da [PD-106597](../2026-12-23_PD-106597_e2e-sessao-cookie-varredura-final-partner-portal/README.md). O MR entrou na branch `feature/PD-106589`, não na develop.

## Como
- **Boot:** `server/utils/bootCheck.js` e `server/plugins/bootCheck.js` carregam as rotas de `bffRoutes` e conferem `PORTAL_AUTH_*` e `NUXT_OIDC_ENC_KEY`. A falha escreve no log a rota ou a variável, sem o valor, e encerra com código 1. `yarn dev` não faz a conferência.
- **`/healthz`:** espera a conferência. O Nitro abre a porta sem esperar plugin assíncrono, então a probe é o que segura o tráfego.
- **ADR-077:** decisões da migração, sessão em cookie selado com os tamanhos medidos, os dois limites aceitos, lacunas e caminho de volta.
- **`.env.example`:** `NUXT_PUBLIC_*` no lugar de `PUSHER_*` e `GTM_*`, que o código não lê mais. Saiu `PORTAL_PRIVATE_KEY_JWT_GENERATED_KEY_ENABLED`. As três variáveis de GTM ficam comentadas e a de `AUTH` sem valor, porque no Helm ela é selada.
- **Docs:** `AGENTS.md`, `README.md` e os guias de UI, testes e BFF com o estado atual.
- **`build/Dockerfile`:** removido. A lib do Jenkins (`me.nuxt`) usa o `Dockerfile` da raiz por padrão.

## Onde
partner-portal: `server/utils`, `server/plugins`, `/healthz`, ADR, `.env.example`, docs e `build/`.

## Resultado / impacto
Subida do `.output` testada completa, sem `PORTAL_USER_GRPC`, sem `PORTAL_WORKFLOW_GRPC`, sem `NUXT_OIDC_ENC_KEY` e sem `PORTAL_AUTH_SECRET`: só a completa respondeu 200 em `/healthz`, as outras encerraram com código 1. Em Linux com limite de 256 MiB: 120 MiB depois de subir e 140 MiB após 1.800 requisições, sem usuários reais. 8.118 testes passando, build ok e E2E simulado 33/33 sobre o `.output`.

Pendências:
- As variáveis do Helm estão em devops/helm/plataforma/partner-portal!92 ([PD-106793](https://me.pro.mercadoe.rocks/pd-106793)), que precisava estar selado, mergeado e publicado antes do MR final para a `develop` (!633). Os dois mergearam em 2026-12-28, ver [PD-106589](../2026-12-28_PD-106589_migracao-nuxt4-vue3-partner-portal/README.md).
