---
data: 2026-12-16
ticket: PD-105512
ticket_url: https://me.pro.mercadoe.rocks/pd-105512
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/595
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [front]
---

# Farol de Integração: etapa 2 (ERP e documentos)

## Resumo
O Farol de Integração ganhou a etapa 2, onde o usuário informa o ERP, a hospedagem, os documentos a integrar com a direção e as perguntas de cada ERP.

## Problema
A página do Farol só tinha a etapa 1 ([PD-105511](../2026-12-15_PD-105511_farol-pagina-etapa-projeto/README.md)). Faltava coletar dados do ERP e dos documentos.

## Por que
Segue o quadro do Farol (card pai [PD-3966](https://me.pro.mercadoe.rocks/pd-3966)). A lista de documentos e as direções vêm do Hub (`/v1/document-types`), então o documento só oferece a direção que a API pública suporta.

## Como
- **Página do Farol:** navegação Voltar/Continuar entre as etapas 1 e 2, e as etapas prontas também abrem pela barra. O catálogo de documentos carrega junto com o Farol; se falhar, só a lista de documentos mostra o erro e o resto da página segue usável.
- **Etapa 2 (`LighthouseErpStep`):** ERP (Protheus, SAP, Datasul, NetSuite, Oracle EBS, Oracle Fusion, Outro), hospedagem por ERP (NetSuite e Oracle Fusion mostram SaaS fixo), ambiente compartilhado, canal de comunicação, documentos em lista única com uma direção cada, volumetria informativa e perguntas por ERP.
- **Análise de customização (`LighthouseCustomization`):** só no Protheus, com "Baixar programa de diagnóstico" e "Importar resultado" bloqueados em "Em breve". Nos outros ERPs entra a pergunta "Pedido e recebimento têm customizações?".
- **Regras (`utils/integrations/lighthouse/erp.js`):** catálogo a partir dos tipos do Hub, perguntas visíveis por ERP, documento, direção e hospedagem, e limpeza do que vai pro Hub (nome do "Outro ERP" só com Outro, hospedagem válida para o ERP, só respostas das perguntas que aparecem).
- **Salvar e retomar:** as respostas ficam em `answers.erp` do Farol, junto com a etapa 1.
- **Textos:** todos os idiomas.

## Onde
partner-portal: página do Farol, `LighthouseErpStep`, `LighthouseCustomization`, `utils/integrations/lighthouse/erp.js`, locales

## Resultado / impacto
O usuário preenche a etapa 2 do Farol, salva e retoma com a etapa 1. Pipeline verde. Ficaram fora, como combinado no quadro: modelo recomendado, as perguntas que dependiam dele (quem desenvolve o envio, contratação, data, job agendado) e o alerta do Discovery Rápido. As etapas 3 e 4 seguem em [PD-105513](https://me.pro.mercadoe.rocks/pd-105513) e [PD-105514](https://me.pro.mercadoe.rocks/pd-105514).

## Imagens
Sem prints na pasta: os do MR mostram a organização do ambiente local, e a lista de documentos foi simulada no navegador. Estão no [MR !595](https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/595) (etapa 2 vazia, Protheus, SAP, NetSuite e falha do catálogo).
