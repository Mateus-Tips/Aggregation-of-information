---
data: 2026-12-02
ticket: PD-105343
ticket_url: https://me.pro.mercadoe.rocks/pd-105343
mr:
  - https://gitlab.miisy.me/identity/meweb/me-sso-hipster/-/merge_requests/78
projeto: Login Hipster
tipo: tech-debt
camada: [front]
---

# Lockfile atualizado pra corrigir dependências vulneráveis

## Resumo
Corrigi as vulnerabilidades do me-sso-hipster que saem só atualizando o lockfile, sem trocar major de nada. O `yarn audit` caiu de 903 pra 375 alertas, e de 27 pra 3 CRITICAL.

## Problema
O `yarn audit` acusava 903 alertas, 27 deles CRITICAL.

## Por que
É a primeira etapa da [PD-105342](https://me.pro.mercadoe.rocks/pd-105342): tirar primeiro o que dá pra corrigir sem risco, dentro das faixas que os pacotes já declaram.

## Como
- **`yarn.lock`:** as entradas vulneráveis foram resolvidas de novo pra versão corrigida dentro da faixa pedida pelo pacote pai. Entre elas estão cross-spawn, pbkdf2, sha.js, lodash, js-yaml, ws, postcss, babel, http-proxy-middleware, follow-redirects, dompurify e qs.
- **`me-toolkit`:** subiu de 2.137.1 pra 2.140.0, a versão que o `meweb-module` fixa, pra não ter duas cópias do toolkit. `meweb-module` e `meweb-header` subiram em patch pelo lockfile.
- **Dependências diretas:** saíram `lodash` e `uuid`, que não são importados em lugar nenhum.

## Onde
me-sso-hipster: `yarn.lock`, `package.json`

## Resultado / impacto
De 903 pra 375 alertas e de 27 pra 3 CRITICAL, sem mudança visual. `yarn eslint`, `yarn test` (40/40) e `yarn build` passam.

Os 3 CRITICAL que sobraram ficam pras próximas etapas da PD-105342:
- `tar` 6, que só tem correção no major 7, e o Nuxt 2 prende na 6;
- `form-data` 2.3.3, que vem do `@cypress/request` e é só de dev.

A segunda etapa, com `resolutions` no mesmo major, entrou na [PD-105346](../2026-12-03_PD-105346_resolutions-vulnerabilidades-hipster/README.md). Depois vêm axios e o módulo de observabilidade.

## Imagens
Sem prints (sem mudança visual).
