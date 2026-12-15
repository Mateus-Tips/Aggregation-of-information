# Pendências do brag

MRs e decisões que ainda não viraram task. Ao registrar ou resolver, apagar a linha.

- [ ] **PF-94718 (partner-portal !597, token npm removido do `.npmrc`):** aberto em 2026-12-15, sem aprovação e 1 thread aberta (2026-12-15). Também troca o Dockerfile para `node-24-runtime`. O me-login-hipster !179 já mergeou e está na [task](tasks/2026-12-15_PF-94718_token-npm-login-hipster/README.md). A revogação do token no Nexus fica com o SRE, depois que os dois passarem no pipeline. Adicionar o !597 na task quando mergear.
- [ ] **PD-105511 (partner-portal !589, página do Farol com a etapa 1 do projeto):** aberto em 2026-12-11, 2 aprovações (eliseu.mendes, alineykikuchi) e 1 thread aberta em 2026-12-15. O Hub ([PD-105510](tasks/2026-12-11_PD-105510_farol-integracao-hub/README.md)) já entrou. Registrar quando mergear.
- [ ] **PD-105430 (me-sso-hipster !90, axios e módulo de observabilidade):** 2 aprovações (eliseu.mendes, alineykikuchi) e nenhuma thread aberta em 2026-12-15. Registrar quando mergear.
- [ ] **PD-106047 (me-sso-hipster !91, deps sem uso e patches de baixo risco):** 2 aprovações (eliseu.mendes, alineykikuchi) e 1 thread aberta em 2026-12-15. Registrar quando mergear.
- [ ] **PD-106194 (integration-hub !363, métrica de flows por workflow):** aberto em 2026-12-14, sem aprovação e 2 threads abertas em 2026-12-15. Gauge `integration_flows` por tenant, base do painel de integrações por workflow ([PD-106193](https://me.pro.mercadoe.rocks/pd-106193)). Registrar quando mergear.
- [ ] **PD-105512 (partner-portal !595, Farol etapa 2: ERP e documentos):** Draft aberto em 2026-12-14, sem aprovação e 1 thread aberta em 2026-12-15. Registrar quando mergear.
- [ ] **PD-105862 (dashboard Grafana do SSO):** o !89 foi fechado sem merge em 2026-12-10. Falta validar com o Rafa; registrar quando entrar.
- [ ] **Observabilidade do SSO ([PD-105433](tasks/2026-12-09_PD-105433_observabilidade-jornada-sso/README.md)):** falta `NUXT_PUBLIC_OBSERVABILITY_ENVIRONMENT` no Helm de cada ambiente e conferir os eventos no Grafana depois do trunk. Atualizar a task quando acontecer.
- [ ] **Shared-library pra master (PD-105646):** promover a `me-beta` e voltar o supplier-catalogs-api pra `@Library('me')`. Atualizar a [PD-105647](tasks/2026-12-08_PD-105647_supplier-catalogs-spec-v2/README.md) quando acontecer.
- [ ] **Print `03-dependencias-logs.png` da [PD-93540](tasks/2026-11-23_PD-93540_dashboard-identity-api/README.md):** mostra o IP interno `10.96.193.10` e o host do Postgres do Keycloak de prod. Decidir se corta o print ou troca pelo link do upload, porque este repo também vai pro GitHub pessoal.
