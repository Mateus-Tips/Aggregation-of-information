---
data: 2026-12-09
ticket: PD-105433
ticket_url: https://me.pro.mercadoe.rocks/pd-105433
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/82
projeto: SSO Hipster
tipo: observabilidade
camada: [front]
---

# Observabilidade de jornada do SSO no Grafana Faro

## Resumo
Liguei a observabilidade de jornada do me-sso-hipster no Grafana Faro. A sessão de RUM fica associada ao usuário logado, e salvar provider, falhar ao salvar e ligar ou desligar o SSO viram eventos filtráveis no Grafana. Segue o que já tinha sido feito no login ([MW-91273](../2026-10-13_MW-91273_observabilidade-jornadas-login/README.md)).

## Problema
O app já carregava o `me-nuxt2-observability-module` fora de `development`, mas não mandava nenhum evento de negócio e a sessão não tinha usuário.

## Por que
Sem eventos não dá pra saber no Grafana quantas vezes um provider foi salvo, quantas vezes falhou e com qual status, nem quem ligou ou desligou o SSO.

## Como
- **Serviço de provider (`src/services/provider.js`):** recebe o `$observability` injetado pelo módulo e emite:
  - `sso_provider_saved` (`providerType`, `isEdit`) depois de salvar SAML ou OpenID;
  - `sso_provider_save_failed` (`providerType`, `status` HTTP ou `network`) quando a API recusa, repassando o erro como antes;
  - `sso_toggled` (`enabled`) depois de ativar ou desativar o SSO.
- **Identidade (`src/plugins/observabilityUser.js`):** chama `setUser` com id e nome do usuário do store `me` do meweb-module, na hora e quando o usuário carregar depois. O plugin do módulo só procura `$auth`, que este app não tem.
- **Atributos como texto** (`'true'`, `'422'`), porque o Faro só aceita string nos eventos.
- **README:** seção Observability com as variáveis de ambiente e a tabela dos eventos.
- **Testes:** `provider.spec.js` prova cada evento no fluxo certo com um `$observability` falso, e nenhum evento em leitura, upload e exclusão. `observabilityUser.spec.js` cobre usuário já logado, logando depois e ninguém logado.

## Onde
me-sso-hipster: `src/services/provider.js`, `src/plugins/observabilityUser.js`, README, specs

## Resultado / impacto
As jornadas de configuração do SSO passam a aparecer no Grafana por usuário. Em `development` o módulo não existe e as chamadas não fazem nada.

Falta a variável `NUXT_PUBLIC_OBSERVABILITY_ENVIRONMENT` no Helm de cada ambiente, que fica em outro repo. Conferir os eventos chegando no Grafana fica pra depois do deploy em trunk.

## Imagens
Sem prints (sem mudança visível).
