# Brag document: ME

## Fluxo

1. Concluiu a task (MR aprovado e validado no ambiente)? Cria `tasks/YYYY-MM-DD_MW-XXXXX_slug/README.md` a partir de `_templates/task.md`. Imagens na mesma pasta.
2. Chegou a review? Cria `reviews/YYYY-MM-DD/consolidado.md` a partir de `_templates/consolidado.md`, listando as tasks que ainda não estão em nenhum consolidado, agrupadas por projeto.
3. Apresenta o consolidado. Esqueceu algum detalhe? Abre o README da task.

## Registrar task (quando receber link de MR)

1. Ler o MR: `glab api --hostname gitlab.miisy.me "projects/<path url-encoded>/merge_requests/<iid>"`. Usar título, descrição, `state` e `merged_at`. O ticket vem do título ou da branch.
2. MR não mergeado (aberto ou Draft): não registrar. Avisar e pedir pra mandar de novo quando entrar.
3. Ver se já está registrado: `grep -rl "<path>/-/merge_requests/<iid>\b" tasks/`.
4. Mesmo ticket de uma task existente: adicionar o link na lista `mr` dela. Ticket novo: criar `tasks/YYYY-MM-DD_<TICKET>_slug/README.md` a partir do template.
   - Data = `merged_at` convertido pro horário de Brasília (UTC-3). Exemplo: 01:53 UTC do dia 18 é dia 17.
   - Pasta e campo `ticket` usam a chave como está no MR (PD-, PF-, MW-, TASK-).
   - `ticket_url`: `https://me.pro.mercadoe.rocks/<chave em minúsculo>`, por exemplo `pd-93811`. Tasks antigas com link do Jira ficam como estão.
   - `projeto`: sair da tabela "Projeto por repo" abaixo. Nunca deduzir pelo nome do repo.
5. Texto em pt-BR, direto, só com o que está no MR ou no ticket. Número sem fonte não entra.
6. Prints do MR: baixar pra pasta da task com `glab api --hostname gitlab.miisy.me "projects/<path url-encoded>/uploads/<secret>/<arquivo>" > 01-nome.png` e conferir antes se o print não mostra dado sensível.
7. Tasks relacionadas (mesma história, MR que depende de outro): link relativo entre os READMEs. Se uma task antiga dizia "falta X" e X entrou, atualizar a linha dela.
8. Commitar e dar push no `main`: `docs: register <TICKET> task` (ou `tasks` com vários tickets).
9. Responder com o que foi registrado e quantas tasks estão pendentes pro próximo consolidado.
10. Conferir `pendencias.md`: se o MR resolve uma linha, apagar a linha. MR não mergeado ou decisão em aberto entra lá.

## Texto da daily (quando pedir)

1. Levantar os MRs: abas do GitLab no Chrome e `glab api --hostname gitlab.miisy.me "merge_requests?scope=created_by_me&state=all&updated_after=<ontem>"`. MR de outra pessoa não entra (no máximo "revisando X").
2. Conferir o estado na hora (merge, aprovação, thread aberta, pipeline). Não citar pipeline rodando nem bloqueio que não é do dev.
3. Blocos: o que entrou ontem, esperando review, aberto hoje (Draft), pendente. Uma ou duas frases por item com o que muda, sem lista de arquivo.
4. Texto curto pra falar em voz alta. Detalhe técnico fica no brag.
5. Registrar no brag o que mergeou e atualizar `pendencias.md` junto.

## Estrutura

| Pasta | Conteúdo |
|-------|----------|
| `tasks/` | Uma pasta por task concluída (descrição completa + imagens) |
| `reviews/` | Uma pasta por review (consolidado apresentado) |
| `metricas/` | MRs por mês (ME Pro + tasks) |
| `_templates/` | Moldes de task e consolidado |

Datas sempre `YYYY-MM-DD` para ordenar certo.

## Projeto por repo

O campo `projeto` da task sai do repo do MR. Repo fora desta tabela: perguntar antes de registrar e incluir aqui.

| Repo (GitLab) | Projeto |
|---------------|---------|
| `partner-ecosystem/partner-portal`, `partner-ecosystem/integration-hub`, `meweb/api/graphql-gateway`, `devops/helm/plataforma/partner-portal`, `devops/helm/data/redpanda` | Partner Portal (iPaaS) |
| `identity/meweb/me-login-hipster` | Login Hipster |
| `identity/meweb/me-sso-hipster` | SSO Hipster |
| `identity/me-identity` | ME Identity |
| `meweb/package/aspnet-extensions/me-aspnet-extensions`, `jenkins-group/shared-libraries`, `meweb/api/supplier-catalogs-api`, `me-dev-portal/developer-portal` | Plataforma / Dev Portal |
| `observability/dashboards` | projeto do sistema que o dashboard acompanha |
