---
data: 2026-11-23
ticket: PD-93540
ticket_url: https://me.pro.mercadoe.rocks/pd-93540
mr:
  - https://gitlab.miisy.me/observability/dashboards/-/merge_requests/183
projeto: ME Identity
tipo: observabilidade
camada: [infra]
---

# Dashboard Identity API no Grafana

## Resumo
Criei o dashboard Identity API (pasta Identity) pra acompanhar o me-identity num lugar só: volume e falhas das operações de usuário e convite, saúde das rotas, recursos dos pods, dependências e os erros mais frequentes nos logs.

## Problema
Não havia um dashboard dedicado à API do me-identity no Grafana.

## Por que
Ver num lugar só o volume e as falhas de cada operação, a saúde das rotas e os erros nos logs, separando erro de verdade de recusa por regra de negócio.

## Como
- **Operações (prod e stg, métricas HTTP):**
  - um card por operação com total, % de recusa (4xx) e % de erro (5xx). As operações são convite enviado, reenviado e expirado, cadastro, configurações de segurança, reset e criação de senha, troca de e-mail e perfil alterado;
  - chamadas por minuto por operação;
  - tabela das recusas e erros por rota e status.
- **Respostas esperadas fora da conta de erro:** alinhado com o tech lead, são regra de negócio e não entram como erro:
  - 404 e 422 de `GET /users/{email}`;
  - 422 do webhook de expirar convite;
  - 422 da aplicação das configurações de segurança.
- **Saúde (todos os ambientes, traces):**
  - requisições por minuto, erros por rota e p95 por rota, com filtro **Rota**;
  - clicar numa barra de erro filtra o dashboard pela rota ou abre os traces com erro dela no Explore;
  - health checks ficam de fora.
- **Recursos e dependências:**
  - CPU e memória (% do limite) por pod;
  - chamadas e p95 por destino (banco, Keycloak, me-dispatcher, notification-api).
- **Logs (Loki):**
  - "Erros mais frequentes" agrupa por operação e primeira linha da exceção;
  - "Últimos erros da API" mostra uma linha curta por erro;
  - as recusas por regra de negócio ficam de fora, e as quedas do Redpanda viram uma linha só.
- Textos de ajuda dos painéis em português.

## Onde
observability/dashboards: dashboard Identity API (uid `identity-backend`, pasta Identity)

## Resultado / impacto
O time do Identity acompanha num dashboard só as operações, as rotas, os pods, as dependências e os erros.

Observações do MR:
- As métricas HTTP só existem em prod e stg, por isso Operações mostra só esses ambientes.
- O dashboard já tinha sido criado na mão no Grafana, com o mesmo uid, pra validação. Depois do merge, falta conferir que o operador assumiu a pasta e o dashboard sem duplicar.

## Imagens
Prod, últimos 14 dias.

Operações: cards por operação, chamadas por minuto e top recusas e erros.
![Operações](01-operacoes.png)

Saúde: rotas com o filtro Rota, CPU e memória por pod.
![Saúde](02-saude.png)

Dependências e logs: chamadas e p95 por destino, erros mais frequentes e últimos erros.
![Dependências e logs](03-dependencias-logs.png)
