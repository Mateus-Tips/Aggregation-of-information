---
data: 2026-12-21
ticket: PD-105513
ticket_url: https://me.pro.mercadoe.rocks/pd-105513
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/602
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [front, bff]
---

# Farol de Integração: etapa 3 (Verificações)

## Resumo
O Farol de Integração ganhou o passo 3, onde o parceiro confere a API key do ME, diz onde ficam no ERP os campos que o ME exige e, no Protheus, lê o dicionário SX3/SX7.

## Problema
O Farol parava no passo 2 ([PD-105512](../2026-12-16_PD-105512_farol-etapa-erp-documentos/README.md)). Faltava checar o que pode travar a integração antes do kick-off.

## Por que
Continua o quadro do Farol. Nada bloqueia o avanço: o que faltar vira pendência no diagnóstico (passo 4, [PD-105514](../2026-12-29_PD-105514_farol-etapa-diagnostico-plano-partner-portal/README.md)).

## Como
- **BFF:** rota `GET /api/integrations/document-types/:id/contract`, que repassa o `/v1/document-types/{id}/contract` do Hub (`requiredPaths`), e `fetchDocumentTypeContract` no service.
- **API key do ME:** consulta real em `/api/keys` pelo botão Verificar, com link pra criar a chave e resultado com evidência e como resolver. Chaves criadas pelas integrações (ipaas/integrationhub) não contam.
- **Campos obrigatórios no ME:** só documentos ERP → ME. A lista vem do contrato do Hub (só as folhas). Cada campo recebe "É outro campo" (com o nome no ERP), "Não temos" ou "Não sei", com contagem e resultado por documento.
- **Dicionário Protheus:** só com ERP Protheus. O arquivo é lido no navegador e não sai da máquina, só o resumo vai pro `answers`. Lê CSV (largura fixa, ISO-8859-1) e XML (SpreadsheetML). `X3_OBRIGAT` marca obrigatório e `X3_PROPRI = U` marca customizado.
- **Campos obrigatórios no ERP:** só Protheus e documentos ME → ERP. Origem Vem do ME, Valor fixo, Regra ou default no ERP ou Não sei, com opção de adicionar campo e status do teste de inclusão.
- **Persistência:** `answers.checks` no PUT do farol, podado pros documentos e direções do passo 2. Os caminhos do contrato ficam em listas, porque o Hub recusa chave com ponto.
- **Refactor:** `LighthouseToggle` extraído do passo 2 e reaproveitado; `documentLabel` foi pra `utils/integrations/lighthouse/erp.js`.
- **Textos:** 6 idiomas.

## Onde
partner-portal: BFF de document-types, página do Farol, componentes do passo 3, `utils/integrations/lighthouse/erp.js`, locales

## Resultado / impacto
O parceiro preenche o passo 3 do Farol, salva e retoma junto com os passos anteriores. Pipeline verde, aprovado e mergeado em 2026-12-21. Recebimento e Razão contábil ainda não têm tabela Protheus mapeada, fica pro refinamento com o dev Protheus. Fora do MVP: webhook de retorno e modelo recomendado.

## Imagens
Prints locais, com Hub do develop. O dicionário é sintético. `/api/keys` dá 500 no ambiente local (o primeiro print é esse 500 real) e o print de organização sem chave simulou uma resposta só com chave de integração.

![api key indisponível](01-verificacoes-api-key-indisponivel.png)
![api key sem chave própria](05-api-key-sem-chave.png)
![campos obrigatórios no ME](02-campos-obrigatorios-me.png)
![dicionário Protheus](03-dicionario-protheus.png)
![campos obrigatórios no ERP](04-campos-obrigatorios-erp.png)
