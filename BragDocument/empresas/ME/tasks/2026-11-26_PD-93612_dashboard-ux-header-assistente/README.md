---
data: 2026-11-26
ticket: PD-93612
ticket_url: https://me.pro.mercadoe.rocks/pd-93612
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/554
projeto: Partner Portal (iPaaS)
tipo: melhoria-ux
camada: [front]
---

# UX do Dashboard e ações do header do assistente

## Resumo
Levei pro Dashboard os princípios de UI/UX e acessibilidade de Minhas Integrações e do assistente: KPIs mais claros, gráficos legíveis no celular e cores do design system. No assistente, o Editar fica sempre no mesmo lugar e editar uma integração suspensa pede confirmação.

## Problema
- **Dashboard:**
  - o volume de execuções usava verde e vermelho como se fosse bom ou ruim;
  - o Total de falhas não batia com os chips;
  - no celular, os horários do tráfego ficavam ilegíveis;
  - as cores voltavam pro padrão do toolkit ao trocar o período.
- **Assistente:**
  - o botão Editar mudava de lugar conforme o estado da integração;
  - editar uma integração suspensa destravava sem aviso;
  - o ERP próprio tinha label duplicado;
  - o passo de Parâmetros tinha espaçamento desigual.

## Por que
Deixar o Dashboard e o assistente no mesmo padrão de UI/UX e acessibilidade das outras telas.

## Como
- **KPIs:**
  - números no formato do idioma, zero em cor neutra e variação com seta;
  - só a taxa de sucesso usa verde ou vermelho, e ela fica neutra quando não há execução no período;
  - o card Esgotadas ganhou a linha "Entregas que pararam após todas as tentativas";
  - o Total de falhas soma só tráfego e resultado de integração, igual aos chips.
- **Gráficos:**
  - tráfego com eixo Y só de inteiros e, no celular, horários de 4 em 4h, com a hora exata no tooltip;
  - rosca com "Resultados" no centro e a quantidade de cada status na legenda;
  - cores lidas dos tokens do design system no `:root` (`utils/shared/cssVariable.js`) e reaplicadas a cada recarga.
- **Monitoramento / Falhas:** o "Detalhes" virou botão, com contraste melhor na chave da integração.
- **Header do assistente:** a ação de estado fica à esquerda (Suspender na ativa, Excluir na suspensa), e o Editar fica sempre à direita, em azul.
- **Editar integração suspensa:** abre um modal avisando que a integração volta pra revisão e que o teste precisa ser refeito.
- **Parâmetros:**
  - o label visível "Nome do novo ERP" saiu, e o campo segue anunciado pelo leitor de tela via `aria-label`;
  - a separação entre as linhas ficou com 24px em cima e embaixo. Antes eram 40px e 24px.
- **Docs:** a ADR-031 explica de onde sai cada número de falhas e esgotadas, e a ADR-053 registra o modal e a nova ordem dos botões. Textos novos nos 6 idiomas.

## Onde
partner-portal: Dashboard (KPIs, Tráfego da API, Resultados de integração), Monitoramento > Falhas, assistente de integração (header, Parâmetros), ADR-031, ADR-053, locales

## Resultado / impacto
O Dashboard ficou mais claro e legível no celular, com os números de falha batendo com os chips. No assistente, o Editar não muda mais de lugar, e editar uma integração suspensa avisa que ela volta pra revisão.

Os fluxos de criar, publicar, reabrir, suspender e excluir passaram de ponta a ponta nos 3 tipos (Generic Inbound, Generic Outbound e Product Search), com o portal local apontando pro trunk.

## Imagens
Dashboard no desktop: setas, Esgotadas com texto, rosca com contagem e cores do design system.
![Dashboard desktop](01-dashboard-desktop.png)

Dashboard no celular: horários do tráfego legíveis.
![Dashboard celular](02-dashboard-celular.png)

Header da integração ativa, antes e depois.
![Antes](03-header-antes.png)
![Depois](04-header-depois.png)

Confirmação ao editar uma integração suspensa.
![Modal](05-modal-editar-suspensa.png)
