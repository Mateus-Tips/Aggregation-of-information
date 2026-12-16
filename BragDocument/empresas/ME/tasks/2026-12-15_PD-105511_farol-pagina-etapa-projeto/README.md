---
data: 2026-12-15
ticket: PD-105511
ticket_url: https://me.pro.mercadoe.rocks/pd-105511
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/589
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [front, bff]
---

# Página do Farol de Integração com a etapa 1 (sobre o projeto)

## Resumo
O portal ganhou a página do Farol de Integração, com a barra das 4 etapas e o conteúdo da etapa 1, que o usuário preenche, salva e retoma depois.

## Problema
O Farol de Integração não tinha tela. O [Hub](../2026-12-11_PD-105510_farol-integracao-hub/README.md) já guardava os dados, mas o usuário não tinha como preencher nem retomar.

## Por que
É o front do Farol, em cima dos endpoints `GET/PUT /v1/integration-lighthouse` do PD-105510. A etapa 2 entrou no [PD-105512](../2026-12-16_PD-105512_farol-etapa-erp-documentos/README.md).

## Como
- **BFF:** rota `/api/integrations/lighthouse` (GET/PUT) que só repassa ao Hub, com o novo `forwardHubPut`. O GET devolve 204 sem corpo quando o Farol ainda não existe.
- **Página `/integrations/lighthouse`:** item "Farol de Integração" no menu de Integrações, mesmo layout e middleware das irmãs (perfil DEVELOPER). A barra de etapas reaproveita `IntegrationWizardSteps`; as etapas 2 a 4 aparecem pendentes e sem clique.
- **Salvar e retomar:** o Salvar manda a `version` lida. Em 409 mostra aviso com "Recarregar" e bloqueia o Salvar até recarregar. Recarregar e sair da página pedem confirmação com alteração não salva.
- **Etapa 1:** empresa, responsáveis técnicos e de compras (mínimo de 2 por área, só aviso), key-user, férias, homologação, janela de testes e data-alvo do go-live. Férias dentro da janela de testes viram ponto de atenção. Pessoas vão em `personalData` e o resto em `answers.project`. Se o Hub já apagou `personalData` (retenção de 2 meses), a tela abre com as respostas e os campos de pessoas vazios.
- **Ícone:** o Farol usa o `building-lighthouse` do Tabler Icons (MIT). O `AppSidebar` passou a aceitar `svgIcon` e desenha o SVG como máscara CSS, pegando a cor do texto. A exceção está no `docs/agents/ui.md`.
- **i18n:** textos nos 6 locales.
- **Testes:** util, página (204/200, save, 409, erros), componentes e BFF.

## Onde
partner-portal: BFF (`src/api/integrations-lighthouse.js`), página `/integrations/lighthouse`, `components/integrations/lighthouse/`, `utils/integrations/lighthouse/assessment.js`, `AppSidebar`, locales

## Resultado / impacto
Quem tem perfil DEVELOPER na organização preenche a etapa 1 do Farol, salva e retoma depois, sem uma gravação apagar a outra. Pipeline verde.

## Imagens
Sem prints na pasta: os do MR mostram a organização do ambiente local. Estão no [MR !589](https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/589) (etapa 1 vazia e preenchida, aviso de férias, aviso 409, menu).
