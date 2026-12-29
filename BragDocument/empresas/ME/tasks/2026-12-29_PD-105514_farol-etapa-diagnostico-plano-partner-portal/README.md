---
data: 2026-12-29
ticket: PD-105514
ticket_url: https://me.pro.mercadoe.rocks/pd-105514
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/623
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [front]
---

# Farol de Integração: etapa 4 (Diagnóstico e plano)

## Resumo
O Farol de Integração ganhou o passo 4, a última etapa do MVP: o cliente vê quantos itens estão prontos, o que está pendente, como resolver cada ponto e um plano de trabalho para levar ao kick-off.

## Problema
O Farol parava no passo 3 ([PD-105513](../2026-12-21_PD-105513_farol-etapa-verificacoes/README.md)). As respostas das etapas 1 a 3 não viravam um resultado que o cliente pudesse usar.

## Por que
Fecha o MVP do Farol. O cliente chega ao kick-off sabendo o que falta resolver.

## Como
- **Regras do diagnóstico:** `diagnosis.ts` transforma as respostas das etapas 1 a 3 em itens com status, evidência, correção, responsável, esforço e prazo sugerido em dias úteis. Só entra como item o que o cliente consegue responder.
- **Tela da etapa 4:** placar com Pronto, Com ressalvas ou Bloqueado, "Tratar na reunião", pontos de atenção com bloqueios primeiro e atalho para a etapa certa, plano de trabalho do cliente, copiar e imprimir.
- **Campos obrigatórios no ME:** a página carrega os contratos uma vez e divide com as etapas 3 e 4. Se a carga falhar, o documento vira ressalva, com aviso e "Tentar novamente". Nunca aparece como pronto por falta de dados.
- **Impressão:** sai só o resultado, sem menu, cabeçalho nem botões.
- **Numeração das listas:** o plano e os passos de customização voltaram a mostrar 1, 2, 3 (o CSS base do Nuxt UI tirava os números). Corrige também as etapas 2 e 4, que já estavam assim na develop.
- **Ajustes da revisão:** key-user sem e-mail e datas vencidas viram ressalva; a verificação da API key não se perde ao trocar de etapa; etapas já visitadas ficam clicáveis; direção de documento que saiu do catálogo vira ressalva.
- **Testes:** specs novos para o util e o componente da etapa 4, e specs das etapas e da página atualizados.

## Onde
partner-portal: página do Farol, util `diagnosis.ts`, componentes das etapas 3 e 4 (`LighthouseMeFields`, `LighthouseChecksStep`, `LighthouseCustomization`), locales

## Resultado / impacto
O cliente fecha o Farol com placar, pontos de atenção e plano de trabalho, que pode copiar ou imprimir. Mergeado em 2026-12-29. Fora do escopo: modelo recomendado, webhook e autenticação, link com o Discovery, estimativa de go-live, motor de customização e sugestão de campo do Protheus. Segundo o MR, depende do integration-hub [!356](https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/356) no ambiente.

## Imagens
Prints do MR, com dados de exemplo simulados no navegador.

![placar bloqueado](01-placar-bloqueado.png)
![plano de trabalho](02-plano-de-trabalho.png)
![placar pronto](03-placar-pronto.png)
