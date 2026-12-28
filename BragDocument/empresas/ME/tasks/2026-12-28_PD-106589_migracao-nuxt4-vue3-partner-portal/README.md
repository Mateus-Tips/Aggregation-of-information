---
data: 2026-12-28
ticket: PD-106589
ticket_url: https://me.pro.mercadoe.rocks/pd-106589
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/633
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front, bff, infra]
---

# Migração do Partner Portal para Nuxt 4 e Vue 3

## Resumo
Virada do Partner Portal de Nuxt 2 / Vue 2.7 para Nuxt 4 / Vue 3. As telas e os fluxos continuam os mesmos e o login passa a guardar os tokens do Keycloak em cookie cifrado, lido só pelo servidor.

## Problema
O portal rodava em Nuxt 2 e Vue 2.7. Os tokens do Keycloak ficavam no navegador.

## Por que
Card guarda-chuva da migração. O MR final reúne as etapas já mergeadas na branch `feature/PD-106589` e leva tudo para a `develop`. As decisões estão no ADR-077.

## Como
O MR junta nove etapas e um extra, cada um já mergeado na branch:
1. [PD-106590](../2026-12-21_PD-106590_nuxt4-esqueleto-partner-portal/README.md): esqueleto, pipeline e runtime config (!620)
2. [PD-106591](../2026-12-21_PD-106591_bff-express-dentro-do-nitro/README.md): BFF Express dentro do Nitro (!621)
3. [PD-106592](../2026-12-22_PD-106592_login-sessao-servidor-partner-portal/README.md): login com sessão no servidor (!622)
4. [PD-106593](../2026-12-22_PD-106593_plugins-compatibilidade-nuxt4-partner-portal/README.md): plugins de compatibilidade e Pinia (!625)
5. [PD-106594](../2026-12-22_PD-106594_componentes-me-nuxt-ui-partner-portal/README.md): componentes `Me*` sobre Nuxt UI (!626)
6. [PD-106595](../2026-12-23_PD-106595_layouts-navegacao-login-nuxt4-partner-portal/README.md): layouts, navegação e login (!628)
7. [PD-106596](../2026-12-23_PD-106596_port-telas-nuxt4-partner-portal/README.md): port das demais telas (!629)
8. [PD-106597](../2026-12-23_PD-106597_e2e-sessao-cookie-varredura-final-partner-portal/README.md): E2E e varredura final (!631)
9. [PD-106598](../2026-12-23_PD-106598_adr-docs-boot-check-partner-portal/README.md): ADR, docs e conferência no boot (!632)
- Extra: [PD-105780](../2026-12-23_PD-105780_remover-comentarios-lint-partner-portal/README.md), limpeza de comentários e trava no lint (!634)

Ordem de deploy: Helm [PD-106793](../2026-12-28_PD-106793_variaveis-nuxt4-helm-partner-portal/README.md) (!92) selado, mergeado e publicado, depois este MR, que sobe em trunk.

## Onde
partner-portal, com as variáveis no Helm `devops/helm/plataforma/partner-portal`.

## Resultado / impacto
Validação descrita no MR: lint sem erro, 8.148 testes unitários, build e 33 E2E com BFF simulado. Login real em trunk com o portal local (sessão, renovação, troca de organização em duas abas, logout e telas principais) e criação real em trunk de uma integração de Busca de Produtos (mapeada pela IA, testada, publicada, reaberta em leitura, suspensa e excluída) e de um rascunho cancelado.

Usuários logados entram de novo uma vez depois da virada. Caminho de volta: reimplantar a tag anterior.

Pendências:
- Conferir no primeiro deploy em trunk: Eventos com dados, estatísticas do Dashboard, Webhooks, Credenciais, Tokens, API Keys, Buckets, auditoria de login no ME-Audit e memória do pod.
- Seguir para qa, stg, uat e prod. Em qa, stg e uat, confirmar `Revoke Refresh Token` desligado no Keycloak.
- QA: o login do `wright-e2e` espera `POST /api/auth`, que deixa de existir; precisa esperar `GET /api/auth/me`, junto com alguns seletores do me-toolkit.
