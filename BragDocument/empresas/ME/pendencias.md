# Pendências do brag

MRs e decisões que ainda não viraram task. Ao registrar ou resolver, apagar a linha.

- [ ] **Revogação do token npm no Nexus (PF-94718):** os dois MRs (me-login-hipster !179 e partner-portal !597) mergearam em 2026-12-15 e estão na [task](tasks/2026-12-15_PF-94718_token-npm-login-hipster/README.md). A revogação fica com o SRE. Atualizar a task quando acontecer.
- [ ] **PD-106239 (me-login-hipster !180, patches transitivos dentro da faixa, só lockfile):** aberto em 2026-12-15, saiu de Draft, etapa 4 do [PD-105797](https://me.pro.mercadoe.rocks/pd-105797). Sem aprovação e com threads abertas em 2026-12-15. Sem conflito, pipeline verde. Registrar quando mergear.
- [ ] **PD-106194 (integration-hub !363, métrica de flows por workflow):** aberto em 2026-12-14, sem aprovação e 3 threads abertas em 2026-12-15, sem conflito. Gauge `integration_flows` por tenant, base do painel de integrações por workflow ([PD-106193](https://me.pro.mercadoe.rocks/pd-106193)). Registrar quando mergear.
- [ ] **PD-105512 (partner-portal !595, Farol etapa 2: ERP e documentos):** aberto em 2026-12-14 (saiu de Draft em 2026-12-15), o !589 ([PD-105511](tasks/2026-12-15_PD-105511_farol-pagina-etapa-projeto/README.md)) mergeou e o target é `develop`. Aprovado pelo rafael.oliveira, nenhuma thread aberta e pronto pra mergear em 2026-12-15, sem conflito. Registrar quando mergear.
- [ ] **PD-105862 (dashboard Grafana do SSO):** o !89 foi fechado sem merge em 2026-12-10. Falta validar com o Rafa; registrar quando entrar.
- [ ] **Observabilidade do SSO ([PD-105433](tasks/2026-12-09_PD-105433_observabilidade-jornada-sso/README.md)):** falta `NUXT_PUBLIC_OBSERVABILITY_ENVIRONMENT` no Helm de cada ambiente e conferir os eventos no Grafana depois do trunk. Atualizar a task quando acontecer.
- [ ] **Shared-library pra master (PD-105646):** promover a `me-beta` e voltar o supplier-catalogs-api pra `@Library('me')`. Atualizar a [PD-105647](tasks/2026-12-08_PD-105647_supplier-catalogs-spec-v2/README.md) quando acontecer.
- [ ] **Print `03-dependencias-logs.png` da [PD-93540](tasks/2026-11-23_PD-93540_dashboard-identity-api/README.md):** mostra o IP interno `10.96.193.10` e o host do Postgres do Keycloak de prod. Decidir se corta o print ou troca pelo link do upload, porque este repo também vai pro GitHub pessoal.
