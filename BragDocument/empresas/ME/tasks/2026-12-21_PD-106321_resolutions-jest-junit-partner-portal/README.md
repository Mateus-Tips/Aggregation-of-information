---
data: 2026-12-21
ticket: PD-106321
ticket_url: https://me.pro.mercadoe.rocks/pd-106321
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/616
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [front]
---

# Resolutions de instrumentation-http, uuid e cookie e jest-junit 17 no Partner Portal

## Resumo
Fixei três `resolutions` no partner-portal para tirar versões vulneráveis que chegam por outros pacotes e subi o `jest-junit` para a 17. O `yarn audit` caiu de 76 para 70 alertas.

## Problema
Três pacotes transitivos (`@opentelemetry/instrumentation-http`, `uuid` e `cookie`) estavam em versões com alertas, e o `jest-junit` estava na 12.

## Por que
Etapa 2 do [PD-106319](https://me.pro.mercadoe.rocks/pd-106319), depois da [PD-106320](../2026-12-16_PD-106320_lockfile-faixa-partner-portal/README.md). As etapas 3 e 4 são o [PD-106322](https://me.pro.mercadoe.rocks/pd-106322) e o [PD-106323](https://me.pro.mercadoe.rocks/pd-106323).

## Como
- **resolutions:** `**/@opentelemetry/instrumentation-http` `^0.223.2` (resolve 0.223.3), `@mercadoeletronico/me-toolkit/uuid` `^11.1.1` (resolve 11.1.1) e `**/cookie` `^0.7.2` (resolve 0.7.2).
- **devDependencies:** `jest-junit` de `^12.2.0` para `^17.0.0`. O relatório `.target/test/result.xml` continua sendo gerado pelo `yarn test`.
- Nenhuma lib de runtime direta mudou.

## Onde
partner-portal: `package.json`, `yarn.lock`

## Resultado / impacto
`yarn audit`: de 76 para 70 alertas (9 LOW, 57 MODERATE, 4 HIGH). `yarn lint:fix`, `yarn test` e `yarn build` passam. Testado localmente: login com a conta ME, logout, Minhas Integrações e Monitoramento > Execuções. No Dashboard local, `/api/activities` e `/api/activities/stats` voltam 500, sem relação com o diff (só dependências mudaram).

## Imagens
Sem prints: sem mudança visual.
