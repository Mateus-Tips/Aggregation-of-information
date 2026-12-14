# Pendências (estado em 2026-12-14)

Formato: toda menção a card leva chave + título + link.

## Em Preparação para QA (evidência postada)
- [PD-93612 - Dashboard: contagem de falhas, acessibilidade e ajustes de UX](https://me.pro.mercadoe.rocks/pd-93612)
- [PD-104944 - Publicar pedido criado na fila pending.executions (log de descarte)](https://me.pro.mercadoe.rocks/pd-104944)
- [PD-104685 - Router consumindo todos os tópicos de domínio de forma configurável](https://me.pro.mercadoe.rocks/pd-104685)
- [PD-104683 - Contrato da mensagem da fila pending.executions (PendingExecutionMessage)](https://me.pro.mercadoe.rocks/pd-104683)
- [PD-105017 - Liberar tópicos de documento eProc no usuário Redpanda do Router](https://me.pro.mercadoe.rocks/pd-105017)
- [PD-105224 - Manter paridade entre REST e tools MCP](https://me.pro.mercadoe.rocks/pd-105224)
- [PD-105018 - Ligar tópicos de documento eProc no Router (Helm)](https://me.pro.mercadoe.rocks/pd-105018)
- [PD-105079 - Eventos disponíveis por documento outbound no GetAllDocumentTypes](https://me.pro.mercadoe.rocks/pd-105079)
- [PD-105331 - Playwright substitui Cypress com mock da SSO API](https://me.pro.mercadoe.rocks/pd-105331) (me-sso-hipster [!77](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/77))
- [PD-105343 - Etapa 1: atualizar lockfile e deps em patch/minor](https://me.pro.mercadoe.rocks/pd-105343) (me-sso-hipster [!78](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/78))
- [PD-105346 - Etapa 2: forçar versões corrigidas no mesmo major](https://me.pro.mercadoe.rocks/pd-105346) (me-sso-hipster [!79](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/79))
- [PD-105344 - B5 - Unit de contrato e regras](https://me.pro.mercadoe.rocks/pd-105344) (me-sso-hipster [!80](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/80))
- [PD-105399 - [SSO Hipster] B2 - E2E fluxo SAML](https://me.pro.mercadoe.rocks/pd-105399) (me-sso-hipster [!81](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/81)): já estava em Ready For Testing QA, status mantido.
- [PD-105497 - [iPaaS Front] Exigir prints no MR de front antes de abrir](https://me.pro.mercadoe.rocks/pd-105497) (partner-portal [!570](https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/570))
- [PD-105230 - [iPaaS Back] Contrato inbound de catálogo de preço (bulk V2) para fornecedor](https://me.pro.mercadoe.rocks/pd-105230) (integration-hub [!335](https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/335))
- [PD-105464 - [iPaaS Infra] Event-router sobe com HostConfiguration__Module=EventRouter (Helm)](https://me.pro.mercadoe.rocks/pd-105464) (helm partner-portal [!81](https://gitlab.miisy.me/devops/helm/plataforma/partner-portal/-/merge_requests/81))
- [PD-105610 - [iPaaS Infra] Chaves de imagem do router e scheduler nos values-version](https://me.pro.mercadoe.rocks/pd-105610) (helm partner-portal [!83](https://gitlab.miisy.me/devops/helm/plataforma/partner-portal/-/merge_requests/83))
- [PD-105558 - [iPaaS Front] Restaurar cor dos ícones dos KPIs do dashboard](https://me.pro.mercadoe.rocks/pd-105558) (partner-portal [!572](https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/572))
- [PD-105438 - [SSO Hipster] B8 - Formulário SAML perde o que foi digitado ao subir o arquivo de metadata](https://me.pro.mercadoe.rocks/pd-105438) (me-sso-hipster [!83](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/83))
- [PF-94719 - 🟠 [Alto] Possível XSS refletido com ?username= repetido](https://me.pro.mercadoe.rocks/pf-94719) (me-login-hipster [!173](https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/173))
- [PD-105433 - [SSO Hipster] B6 - Observabilidade no repo](https://me.pro.mercadoe.rocks/pd-105433) (me-sso-hipster [!82](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/82)): testada só a identidade (setUser). Eventos sso_provider_saved / sso_provider_save_failed / sso_toggled não testados (mexem na config SSO compartilhada, precisa ok). app_environment ainda production no trunk (falta env no Helm, fora do MR).
- [PD-105646 - [Jenkins] shared-libraries: publicar um spec por versão da API no devspace (opt-in)](https://me.pro.mercadoe.rocks/pd-105646) (shared-libraries [!268](https://gitlab.miisy.me/jenkins-group/shared-libraries/-/merge_requests/268) e [!270](https://gitlab.miisy.me/jenkins-group/shared-libraries/-/merge_requests/270))
- [PD-105647 - [Supplier Catalogs] publicar o spec da V2 no developer portal](https://me.pro.mercadoe.rocks/pd-105647) (supplier-catalogs-api [!94](https://gitlab.miisy.me/meweb/api/supplier-catalogs-api/-/merge_requests/94))
- [PD-105598 - [SSO Hipster] B3 - E2E fluxo OpenID](https://me.pro.mercadoe.rocks/pd-105598) (me-sso-hipster [!86](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/86))

- [PD-105798 - [Login Hipster] Etapa 1: atualizar lockfile e remover deps sem uso](https://me.pro.mercadoe.rocks/pd-105798) (me-login-hipster [!176](https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/176))
- [PD-105824 - [SSO Hipster] B9 - Formulário OpenID libera o salvar depois de corrigir campo obrigatório](https://me.pro.mercadoe.rocks/pd-105824) (me-sso-hipster [!87](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/87)): card já estava em Ready For Testing QA (movido pelo Mateus, print PD-105824-1.png anexado), status mantido.
- [PD-105828 - [SSO Hipster] B4 - E2E ativar e desativar SSO](https://me.pro.mercadoe.rocks/pd-105828) (me-sso-hipster [!88](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/88)): card já estava em Ready For Testing QA (print PD-105828-1.png anexado), status mantido.
- [PF-94933 - [iPaaS Back] Atualizar ME.AspNet.Extensions para 10.18.1 (NU1903)](https://me.pro.mercadoe.rocks/pf-94933) (integration-hub [!361](https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/361)): mergeado, deploy develop ok, hub respondendo no trunk.
- [PD-105510 - [Farol Hub] Guardar o Farol de Integração por organização (ReadinessAssessment)](https://me.pro.mercadoe.rocks/pd-105510) (integration-hub [!356](https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/356)): mergeado, deploy develop ok; swagger do trunk lista GET/PUT /v1/integration-lighthouse e sem token responde 401. GET/PUT autenticado não testado (Hub exige JWT de usuário; API key Basic dá 401).

## Evidência pronta, falta postar (ME.PRO MCP fora em 2026-12-14)
- [PF-94933 - [iPaaS Back] Atualizar ME.AspNet.Extensions para 10.18.1 (NU1903)](https://me.pro.mercadoe.rocks/pf-94933): comentário (merge, pipeline, hub no trunk). Pode já ter entrado (idempotency 7c1e4a2b-9d3f-4e6a-8b1c-2f5d0a9e3b71), conferir antes.
- [PD-105510 - [Farol Hub] Guardar o Farol de Integração por organização (ReadinessAssessment)](https://me.pro.mercadoe.rocks/pd-105510): comentário (swagger trunk com GET/PUT, 401 sem token). Idempotency 3a8f6d1e-5b2c-4f7a-9e0d-6c4b1a2f8e93.
- [PD-105824 - [SSO Hipster] B9 - Formulário OpenID libera o salvar depois de corrigir campo obrigatório](https://me.pro.mercadoe.rocks/pd-105824): prints/pd105824/01-openid-erro-obrigatorio-trunk.png e 02-openid-campos-corrigidos-trunk.png + comentário. Não salvei provider (config SSO compartilhada).
- [PD-105828 - [SSO Hipster] B4 - E2E ativar e desativar SSO](https://me.pro.mercadoe.rocks/pd-105828): prints/pd105828/01-sso-toggle-ativo-trunk.png (data-cy="sso-enabled-toggle" no trunk) + comentário. Não liguei/desliguei SSO.

## Em Code Review
- [PD-105511 - [Farol Front] Página do Farol, BFF, salvar e retomar e etapa 1 (projeto)](https://me.pro.mercadoe.rocks/pd-105511) (partner-portal [!589](https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/589))
- [PD-106047 - [SSO Hipster] Etapa 4: remover deps sem uso e subir patches de baixo risco](https://me.pro.mercadoe.rocks/pd-106047) (me-sso-hipster [!91](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/91))
- [PD-105430 - [SSO Hipster] Etapa 3: atualizar axios e módulo de observabilidade](https://me.pro.mercadoe.rocks/pd-105430) (me-sso-hipster [!90](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/90))
- [PD-105762 - Server Instructions (Diagnostics): direcionar o cliente ao próprio time de TI/integração em rejeição de mapeamento (DELIVERY/BUSINESS)](https://me.pro.mercadoe.rocks/pd-105762) (integration-hub [!357](https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/357))
- [PD-105231 - [iPaaS Front] Campo Client ID fixo no fluxo inbound de catálogo do fornecedor](https://me.pro.mercadoe.rocks/pd-105231) (partner-portal [!561](https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/561))

## Em Preparação para STG (release/qa, evidência postada)
- [PD-105609 - [iPaaS Back] Aumentar timeout da pipeline do integration-hub para 45 min](https://me.pro.mercadoe.rocks/pd-105609) (integration-hub [!351](https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/351))
- [PD-104972 - [iPaaS Router] Event-router sobe só o módulo dele (HostConfiguration:Module=EventRouter)](https://me.pro.mercadoe.rocks/pd-104972) (integration-hub [!346](https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/346))
- [PD-105611 - [iPaaS Back] Jenkinsfile atualiza imagem do router e scheduler por ambiente](https://me.pro.mercadoe.rocks/pd-105611) (integration-hub [!352](https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/352))

## Em Preparation For Production (release/stg, evidência postada)
- [PF-93699 - [Login Hipster] Restaurar scroll da lista de contas na troca de conta](https://me.pro.mercadoe.rocks/pf-93699) (me-login-hipster [!168](https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/168))

## Em aberto
- [PD-93540 - [Identity API] Dashboard Grafana do backend](https://me.pro.mercadoe.rocks/pd-93540): já estava no Grafana (pasta "Identity", via !183). [!185](https://gitlab.miisy.me/observability/dashboards/-/merge_requests/185) move para a pasta "Login Hipster"; confirmar com o Mateus se a pasta certa é essa ou uma "Identity" com os dois. Card em Code Review.
- [PD-105230 - [iPaaS Back] Contrato inbound de catálogo de preço (bulk V2) para fornecedor](https://me.pro.mercadoe.rocks/pd-105230): price-catalog só aparece para fornecedor; não testei com usuário supplier no trunk. [!359](https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/359) (documentRef para o spec v2) mergeado, deploy develop ok; mesmo bloqueio. Helm [!86](https://gitlab.miisy.me/devops/helm/plataforma/partner-portal/-/merge_requests/86) ok: Hub chama a supplier-catalogs v2 no trunk (403 com fornecedor 5516647 é esperado, sem permissão). Falta ver envio com sucesso usando fornecedor 5695282 (tem permissão com comprador 1804160).

- [PD-105231 - [iPaaS Front] Campo Client ID fixo no fluxo inbound de catálogo do fornecedor](https://me.pro.mercadoe.rocks/pd-105231) (partner-portal [!561](https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/561)): mergeado, develop deploy ok; falta print no trunk com usuário fornecedor (mesmo bloqueio do PD-105230). Card em Code Review.
- [PD-105862 - [SSO Hipster] B7 - Dashboard Grafana local](https://me.pro.mercadoe.rocks/pd-105862): [!89](https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/89) fechado sem merge (draft); card em In Development.

## Concluído
- [PD-105232 - [Developer Portal] Guia da V2 do bulk de catálogo do fornecedor](https://me.pro.mercadoe.rocks/pd-105232) (developer-portal [!92](https://gitlab.miisy.me/me-dev-portal/developer-portal/-/merge_requests/92), master/prod)

## Contexto
- [PD-105079 - Eventos disponíveis por documento outbound no GetAllDocumentTypes](https://me.pro.mercadoe.rocks/pd-105079) (integration-hub [!331](https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/331)): o pipeline develop #255 falhou no Test; o Eliseu corrigiu (commit 08906f6b, [PD-104712 - [Conector Agendado] Abrir os MRs para o develop (integration-hub e partner-portal) e fazer o merge](https://me.pro.mercadoe.rocks/pd-104712)) e os pipelines 238844 e 238855 passaram. Comentário complementar já postado.
