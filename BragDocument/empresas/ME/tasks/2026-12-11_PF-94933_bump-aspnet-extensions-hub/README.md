---
data: 2026-12-11
ticket: PF-94933
ticket_url: https://me.pro.mercadoe.rocks/pf-94933
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/361
projeto: Partner Portal (iPaaS)
tipo: bug
camada: [back]
---

# Build do integration-hub destravado com ME.AspNet.Extensions 10.18.1

## Resumo
A pipeline do integration-hub voltou a passar depois que subi o ME.AspNet.Extensions pra versão que corrige a vulnerabilidade do `Microsoft.Bcl.Cryptography`.

## Problema
O `dotnet restore` passou a falhar com `NU1903`: o `Microsoft.Bcl.Cryptography` 10.0.2 (GHSA-jhxf-6qff-p2jg) entrava transitivo pela `ME.AspNet.Extensions.Security.Csharp` 10.16.7, e o `TreatWarningsAsErrors` trava o restore. A develop ainda aparecia verde só porque o último build era de 09/12, antes do advisory.

## Por que
Com o restore quebrado, nenhum MR do hub passava na pipeline. A lib já tinha sido corrigida no [PF-94867](https://me.pro.mercadoe.rocks/pf-94867) (aspnet-extensions !83, do Gustavo, que eu aprovei); faltava o hub usar a versão nova.

## Como
- **`Directory.Packages.props`:** `ME.AspNet.Extensions.Application.Common`, `Persistence`, `Security` e `WebApi` de 10.16.7 pra 10.18.1. Com isso o `Microsoft.Bcl.Cryptography` resolve em 10.0.16.

## Onde
integration-hub: `Directory.Packages.props`

## Resultado / impacto
Restore e build Release sem avisos nem erros, e testes unitários sem regressão. Os MRs abertos do hub (!356, !357, !360) precisaram de rebase pra pipeline voltar a passar.

## Imagens
Sem prints (sem mudança visual).
