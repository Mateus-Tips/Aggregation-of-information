---
data: 2026-12-22
ticket: PD-106594
ticket_url: https://me.pro.mercadoe.rocks/pd-106594
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/626
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front]
---

# Componentes Me* sobre o Nuxt UI no Partner Portal

## Resumo
Os componentes `<me-*>` do me-toolkit (que só existe para Vue 2) foram refeitos em `src/components/me/` sobre o Nuxt UI 4, com o mesmo contrato que as telas já usam. É a etapa 5 da migração Nuxt 4 / Vue 3.

## Problema
O me-toolkit não roda no Vue 3, e as telas do portal dependem dos componentes e das classes do Bootstrap 4.

## Por que
Etapa 5 da migração ([PD-106589](https://me.pro.mercadoe.rocks/pd-106589)), depois da [PD-106593](../2026-12-22_PD-106593_plugins-compatibilidade-nuxt4-partner-portal/README.md). O MR entrou na branch `feature/PD-106589`. O `yarn dev` voltou a compilar os estilos e a montar o app.

## Como
- **Componentes:** todos os `<me-*>` usados em `src`, só com as props que alguma tela usa. Header, Layout, Spinner e DropdownDateForm do eds-next resolvem para os nossos.
- **Gráficos:** `me-chart` com `apexcharts` 3.54.1 (mesma versão do portal atual, ainda MIT), carregado só em tela com gráfico. Os 2 gráficos do dashboard usam o evento `ready` no lugar do `@hook:mounted`.
- **Estilos:** Bootstrap 5 só como SCSS, tokens da ME em `src/assets/tokens.scss`, classes do Bootstrap 4 trocadas pelas do 5.
- **Ícones:** desenhos do Lucide com os mesmos nomes de classe do me-icon, servidos pelo próprio portal em `/_nuxt_icon`, sem buscar em `api.iconify.design`.
- **BFF:** merge da develop com a borda MCP (PD-106474) e as regras de segurança, portada para o Nitro. Caminho desconhecido em `/api/mcp` responde 404 em JSON.
- **Textos e testes:** chaves em `commons.toolkit` nos 6 idiomas; specs de contrato em `tests/unit/components/me` com o Nuxt UI real, no comando do Jenkins; guias `docs/agents/ui.md`, `docs/agents/testing.md` e `AGENTS.md`; ADR-074 emendada.

## Onde
partner-portal: `src/components/me/`, `src/assets/tokens.scss`, locales, `server/` (borda MCP), `docs/agents/`, `Jenkinsfile`.

## Resultado / impacto
Comando do Jenkinsfile: 270 arquivos, 4662 testes passando. Suíte inteira: 4867 passando contra 4381 na base; os 140 arquivos que falham já falhavam (eram 142) e nenhum teste passou a falhar. Lint limpo, nenhum high no audit. Teclado conferido em menu, select, modal, painel lateral, abas, popover e perfil. Diferenças de comportamento: cabeçalho da grade alterna crescente, decrescente e sem ordem; painel de filtros é popover também no celular; saiu o ícone de olho do token de webhooks. Não verificado: telas reais, E2E, `yarn build` e login real. Ficam para as etapas 6 e 7 ([PD-106596](https://me.pro.mercadoe.rocks/pd-106596)): `attachGridRowToggle` (usa `vm.$set`, a linha precisa ser `reactive()`), limpar ou não o valor ao trocar o campo do filtro e a opção "última página" em atividades.

## Imagens
Página de teste temporária, já removida; antigo (me-toolkit) ao lado do novo. Prints no upload do MR:
- [desktop, antigo e novo](https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/626) (`/uploads/c8e4103dfc93789e6aa64238e87ca537/ev-topo.png`)
- abertos: data, período, modal, painel lateral, grade e filtros (`/uploads/8edb86476aaca3d2786dc7c590ff0213/ev-abertos.png`)
- 390x844 (`/uploads/eb93d1487406d3cb70273267a4de7a3f/ev-mobile.png`)
- gráficos do dashboard, desktop e celular (`/uploads/ac429ea1c8394a0f62e47edc0aa656be/ev-chart-desk.png`, `/uploads/971a21074ee90133f531222f04aeb515/ev-chart-mob.png`)
