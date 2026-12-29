---
data: 2026-12-29
ticket: PD-107007
ticket_url: https://me.pro.mercadoe.rocks/pd-107007
mr:
  - https://gitlab.miisy.me/observability/dashboards/-/merge_requests/196
projeto: SSO Hipster
tipo: observabilidade
camada: [infra]
---

# Painéis vazios ou enganosos nos dashboards SSO, Partner Portal e Identity

## Resumo
Corrigi consultas e configuração de painéis do Grafana que ficavam vazios, mostravam número errado ou não diziam do que era o número, em cinco dashboards (SSO Hipster, wizard e mapeamento de API do Partner Portal, Identity e SSO legado).

## Problema
- **SSO Hipster:** o painel Traces navegador → SSO API ficava sempre vazio, porque filtrava por atributos que os spans não gravam.
- **Partner Portal, assistente de integração:** o gráfico de duração ao Hub desenhava uma linha por requisição; LCP, INP, CLS e TTFB mostravam média de percentis em vez do p75; os painéis de erros do wizard mostravam "sem dados" mesmo com erro; a memória por pod passava de 100% do limite (perto de 200%) quando um container reiniciava.
- **Partner Portal, mapeamento de API:** taxa de sucesso do JSONata e taxa de erro dividiam por no mínimo 1 req/s (sucesso perto de 0,01%); sem tráfego, o tempo total ficava em branco e o gráfico de reparo mostrava "NaN".
- **Identity:** parte dos erros aparecia só como "HTTP Response:", alguns sem a operação.
- **SSO legado:** a maior fatia de erros aparecia como "Value", sem a mensagem.

## Por que
Painel vazio ou com número errado esconde problema real e faz o time desconfiar do dashboard.

## Como
- `files/Identity/sso-hipster.json`: traces filtram por `span.url.full` e mostram `span.url.full` e `span.http.response.status_code`.
- `files/Partner Portal/frontend-wizard.json`: duração ao Hub agrupada por `service_name`; p75 direto sobre todas as medições; filtro por página dos erros movido para depois do seletor do Loki; mínimo 0 nas barras e nome sempre visível; memória por pod usa o maior valor de cada container antes de somar; pontos sempre visíveis em LCP e INP.
- `files/Partner Portal/integration-hub-api-mapping.json`: taxas dividem pelo tráfego real, só quando maior que zero; tempo total e reparos mostram "sem dados" sem tráfego.
- `files/Identity/identity-backend.json`: resumo do erro pula o cabeçalho "HTTP Response:"; sem operação, mostra o componente.
- `files/Plataforma/sso_legacy.json`: erros sem `thrown_message` agrupados pelo começo da mensagem.

## Onde
Repo `observability/dashboards`, pastas Identity, Partner Portal e Plataforma.

## Resultado / impacto
Consultas rodadas no Grafana em 29/12 (últimas 24h): o painel de traces passou a devolver spans do me-sso-hipster (antes, nenhum); duração ao Hub com 1 série para p95 e 1 para p50; memória por pod com máximo de 99% do limite (antes, 190%); Identity (prod) com 8 linhas, todas com operação e texto do erro; SSO legado com 31 mensagens distintas, nenhuma sem nome. Mudanças de aparência (mínimo das barras, nome do ERP, pontos do gráfico) não foram conferidas na tela.

O tempo do teste de JSONata (p50/p95/p99) segue em 2,5 / 4,75 / 4,95 s, mas a média real é cerca de 1 ms: as faixas da métrica na aplicação são largas demais e o ajuste precisa ser feito lá.

## Relacionadas
- [PD-93540](../2026-11-23_PD-93540_dashboard-identity-api/README.md): dashboard Identity API.
