---
data: 2026-12-29
ticket: PD-106926
ticket_url: https://me.pro.mercadoe.rocks/pd-106926
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/650
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front]
---

# Telas do Partner Portal em Composition API e TypeScript

## Resumo
As telas e componentes do Partner Portal saíram de Options API e foram para `<script setup lang="ts">`, e os mixins viraram composables. Nenhuma tela, rota ou texto muda.

## Problema
As telas ainda usavam Options API e mixins, mesmo depois da conversão dos arquivos JavaScript para TypeScript no [PD-106925](../2026-12-28_PD-106925_javascript-para-typescript-partner-portal/README.md) (!639).

## Por que
Segunda parte do trabalho que começou no PD-106925. O !650 junta as seis etapas, cada uma revisada e mergeada antes na branch `feature/PD-106926`.

## Como
Seis etapas:
1. [PD-106950](../2026-12-28_PD-106950_composables-base-componentes-comuns-partner-portal/README.md) (!643): composables de base e componentes compartilhados.
2. [PD-106951](../2026-12-28_PD-106951_telas-organizacao-webhook-migracao-dashboard-partner-portal/README.md) (!644): organizações, usuários, API Keys, migrações, webhooks e dashboard.
3. [PD-106952](../2026-12-28_PD-106952_telas-monitoramento-partner-portal/README.md) (!646): monitoramento e eventos.
4. [PD-106953](../2026-12-28_PD-106953_telas-integracoes-conectores-partner-portal/README.md) (!647): integrações e conectores.
5. [PD-106954](../2026-12-29_PD-106954_assistente-integracoes-partner-portal/README.md) (!648): assistente de integrações.
6. [PD-106955](../2026-12-29_PD-106955_farol-fechamento-composition-api-partner-portal/README.md) (!649): Farol e fechamento.

O lint recusa Options API, mixins e `.js` em `src`. A ADR-078 registra a decisão de usar Composition API e TypeScript.

## Onde
partner-portal: telas e componentes, composables, regras de lint e ADRs.

## Resultado / impacto
Nada muda para o usuário. Segundo o MR: lint, checagem de tipos, 8.526 testes unitários e `contract:check` passando; comparação no navegador entre a versão anterior e esta, com serviços simulados, em 499 casos, e a diferença achada na leitura da rota foi corrigida. Memória em 30 voltas entre as telas sem crescimento a mais, e JavaScript enviado ao navegador de 4,67 MB para 4,54 MB. Única diferença mantida: ao sair de Eventos aberto por link com `eventId`, a tela não repete mais uma busca que ninguém usava. Não houve teste com login real nem E2E nesta parte. Deploy não depende de Helm nem de variável nova; o caminho de volta é reimplantar a tag anterior. Os MRs !623 (Farol) e !608 (assistente) mexem em telas convertidas e vão precisar de ajuste.

## Imagens
Sem prints: sem mudança de tela.
