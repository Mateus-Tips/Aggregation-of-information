# Pendências do brag

MRs e decisões que ainda não viraram task. Ao registrar ou resolver, apagar a linha.

- [ ] **PD-105510 (integration-hub !356, Farol de Integração por organização):** aberto desde 2026-12-08, 1 aprovação (alineykikuchi) e threads todas resolvidas em 2026-12-11. Registrar quando mergear.
- [ ] **PD-105824 (me-sso-hipster !87, revalidar campos do OpenID):** 1 aprovação (gustavo_h_schneider) e 4 threads abertas em 2026-12-11. Registrar quando mergear.
- [ ] **PD-105828 (me-sso-hipster !88, E2E de ligar e desligar o SSO):** 1 aprovação (gustavo_h_schneider) e 6 threads abertas em 2026-12-11. Registrar quando mergear.
- [ ] **PD-105511 (partner-portal !589, página do Farol com a etapa 1 do projeto):** aberto em 2026-12-11, sem aprovação. Depende do !356 mergeado e deployado. Registrar quando mergear.
- [ ] **PF-94933 (integration-hub !361, ME.AspNet.Extensions 10.18.1):** aberto em 2026-12-11, sem aprovação. Destrava o `dotnet restore` (NU1903 no `Microsoft.Bcl.Cryptography`) depois da correção da lib no PF-94867. Registrar quando mergear.
- [ ] **PD-105862 (me-sso-hipster !89, dashboard Grafana do SSO):** MR fechado sem merge em 2026-12-10. Confirmar se o dashboard vai direto pro repositório de dashboards e registrar quando entrar.
- [ ] **Observabilidade do SSO ([PD-105433](tasks/2026-12-09_PD-105433_observabilidade-jornada-sso/README.md)):** falta `NUXT_PUBLIC_OBSERVABILITY_ENVIRONMENT` no Helm de cada ambiente e conferir os eventos no Grafana depois do trunk. Atualizar a task quando acontecer.
- [ ] **Shared-library pra master (PD-105646):** promover a `me-beta` e voltar o supplier-catalogs-api pra `@Library('me')`. Atualizar a [PD-105647](tasks/2026-12-08_PD-105647_supplier-catalogs-spec-v2/README.md) quando acontecer.
- [ ] **Print `03-dependencias-logs.png` da [PD-93540](tasks/2026-11-23_PD-93540_dashboard-identity-api/README.md):** mostra o IP interno `10.96.193.10` e o host do Postgres do Keycloak de prod. Decidir se corta o print ou troca pelo link do upload, porque este repo também vai pro GitHub pessoal.
