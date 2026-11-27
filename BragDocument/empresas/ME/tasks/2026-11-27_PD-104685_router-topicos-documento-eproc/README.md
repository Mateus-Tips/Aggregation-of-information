---
data: 2026-11-27
ticket: PD-104685
ticket_url: https://me.pro.mercadoe.rocks/pd-104685
mr:
  - https://gitlab.miisy.me/partner-ecosystem/integration-hub/-/merge_requests/329
projeto: Partner Portal (iPaaS)
tipo: feature
camada: [back]
---

# Router de eventos lê todos os tópicos de documento do eProc

## Resumo
O Router de eventos passou a saber ler os tópicos de documento do eProc: pedido, pré-pedido, contrato, nota fiscal, requisição, cotação, folha de serviço, produto e fornecedor. Quais tópicos rodam de fato continua na configuração do Helm, que hoje só liga o `eproc-order-created`. O tenant agora vem do header `X-TENANT-ID`.

## Problema
O Router só conhecia o `eproc-order-created`. Alguns eventos não traziam o tenant no conteúdo, e isso era uma pendência aberta do [PD-93825](https://me.pro.mercadoe.rocks/pd-93825).

## Por que
Preparar o Router pros outros documentos do eProc sem escrever um consumer por tópico, e resolver de onde vem o tenant.

## Como
- **`EventTopics`:** uma tabela com um tópico por linha: contrato, `documentType`, `operation`, campo do id e campo do tenant. Incluir um tópico novo é uma linha. O mapa saiu do produtor `meweb-data-stream`, com os campos conferidos no `ME.Eproc.Contracts` 3.88.0.
- **`DocumentEventConsumer<TMessage>`:** consumer genérico que lê a linha da tabela e monta a `PendingExecutionMessage`. Substitui o `OrderCreatedEventConsumer`, e o `eproc-order-created` continua igual.
- **Regra do tenant:**
  - vale o header `X-TENANT-ID`, que o produtor grava em todo evento;
  - sem header, ou com header inválido, usa o tenant do conteúdo;
  - sem nenhum dos dois, o evento é descartado;
  - se header e conteúdo divergem, vale o header e sai um `Warning` com os dois valores.
- **Tópicos sem tenant no conteúdo, que agora entram pelo header:** `eproc-order-deleted`, `eproc-preorder-resubmitted`, `eproc-request-updated-history` e `eproc-rfq-status`.
- **`DependencyInjection`:** registra só os tópicos configurados. Um tópico configurado que não está na tabela derruba a subida com erro claro.
- **Testes:**
  - por tópico, um caso que publica e um que descarta;
  - regra do tenant;
  - registro só dos tópicos configurados;
  - uma guarda que falha se um tópico entrar na tabela sem teste.

## Onde
integration-hub: `src/EventRouter` (`EventTopics`, `DocumentEventConsumer`, `EventConsumerBase`, `DependencyInjection`), `EventRouter.UnitTests`, `docs/agents/reference.md` e `testing.md`

## Resultado / impacto
Nada muda no trunk com este MR: o Helm continua ligando só o `eproc-order-created`.

Pra ligar outros tópicos, entram dois MRs com cards próprios, nesta ordem:
1. o usuário no `users.yaml` do Redpanda, com os tópicos;
2. este MR em trunk;
3. um bloco `EventRouterConfiguration__Consumers__N` por tópico no Helm.

A lista de tópicos ainda vai ser validada com o Eric. Ficaram de fora:
- tópicos sem contrato no pacote;
- os que não são evento de documento;
- `eproc-supplier-created/updated`, com dois ids candidatos;
- `marketplace-*`;
- os `-data` (spike [PD-104686](https://me.pro.mercadoe.rocks/pd-104686)).

## Imagens
Sem prints (back).
