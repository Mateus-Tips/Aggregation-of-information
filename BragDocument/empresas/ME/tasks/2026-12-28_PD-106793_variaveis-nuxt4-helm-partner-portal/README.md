---
data: 2026-12-28
ticket: PD-106793
ticket_url: https://me.pro.mercadoe.rocks/pd-106793
mr:
  - https://gitlab.miisy.me/devops/helm/plataforma/partner-portal/-/merge_requests/92
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [infra]
---

# Variáveis do Partner Portal em Nuxt 4 no Helm

## Resumo
O Helm do portal ganha as variáveis que o Partner Portal em Nuxt 4 lê, sem mudar nenhuma variável antiga.

## Problema
O portal novo lê `NUXT_PUBLIC_*` e `NUXT_OIDC_ENC_KEY`, que não existiam no chart. Sem a chave, ele confere a configuração no boot e encerra.

## Por que
Pré-requisito do MR final da migração ([PD-106589](../2026-12-28_PD-106589_migracao-nuxt4-vue3-partner-portal/README.md), !633). O portal atual, em Nuxt 2, ignora as novas e continua lendo `PUSHER_*` e `GTM_*`, que também são o caminho de volta.

## Como
Tudo no `mehc` (o portal); hub, API, traffic, router e scheduler não mudam.
- `NUXT_PUBLIC_APP_ENV`: o ambiente (`global.env`). Sem ela, o link do Backoffice em trunk, qa, stg e uat abriria produção.
- `NUXT_PUBLIC_INTEGRATION_PUBLIC_API_BASE_URL`: igual a `PORTAL_PUBLIC_GATEWAY_API`.
- `NUXT_PUBLIC_PUSHER_KEY` e `NUXT_PUBLIC_PUSHER_CLUSTER`: iguais a `PUSHER_KEY` e `PUSHER_CLUSTER`.
- `NUXT_PUBLIC_GTM_ID` e `NUXT_PUBLIC_GTM_PREVIEW`: iguais a `GTM_ID` e `GTM_PREVIEW`.
- `NUXT_PUBLIC_GTM_AUTH`: lê a chave `GTM_AUTH` que já existe no Secret `partner-portal`.
- `NUXT_OIDC_ENC_KEY`: selada pelo DevOps, uma chave diferente por ambiente.

## Onde
`devops/helm/plataforma/partner-portal`, nos 5 ambientes.

## Resultado / impacto
`helm template` com o chart `mehc` 1.6.0 nos 5 ambientes, antes e depois: as únicas diferenças são as 7 variáveis `NUXT_PUBLIC_*` no Deployment, a `NUXT_OIDC_ENC_KEY` no SealedSecret e o `checksum/secret`. Os valores novos de Pusher e GTM são iguais aos antigos.

O merge reinicia os pods do portal atual, porque o Secret e as variáveis mudam.

Pendências:
- Remover `PUSHER_*` e `GTM_*` fica para um card depois da virada, quando não houver mais volta para o Nuxt 2.
- Acompanhar a memória do portal no primeiro deploy em trunk (medido 120 MiB depois de subir e 140 MiB após 1.800 requisições, com limite de 256 MiB).
