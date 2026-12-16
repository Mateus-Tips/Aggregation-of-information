---
data: 2026-12-16
ticket: PD-106320
ticket_url: https://me.pro.mercadoe.rocks/pd-106320
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/601
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [front]
---

# Lockfile refeito dentro da faixa e remoção do `babel-eslint` no Partner Portal

## Resumo
Refiz entradas antigas do `yarn.lock` do partner-portal dentro da faixa que o `package.json` já declara e tirei o `babel-eslint`, que ninguém usava. O `yarn audit` caiu de 304 para 76 alertas.

## Problema
O lockfile tinha versões antigas de vários pacotes, o que gerava 304 alertas no `yarn audit`. O `babel-eslint` seguia como devDependency sem uso (o ESLint usa o `@babel/eslint-parser`).

## Por que
É a etapa 1 do [PD-106319](https://me.pro.mercadoe.rocks/pd-106319), de atualizar dependências e corrigir vulnerabilidades do Partner Portal. As etapas 2 a 4 são o [PD-106321](https://me.pro.mercadoe.rocks/pd-106321), o [PD-106322](https://me.pro.mercadoe.rocks/pd-106322) e o [PD-106323](https://me.pro.mercadoe.rocks/pd-106323).

## Como
- **yarn.lock:** removi só as entradas de bn.js, ajv, postcss-selector-parser, terser, semver, qs, yaml, postcss, colord, pbkdf2, follow-redirects, @babel/core, @grafana/faro-\* e @opentelemetry/\*, e rodei o `yarn install`. Cada pacote foi para a maior versão que cabe na faixa já declarada, sem `resolutions`.
- **package.json:** saiu a devDependency `babel-eslint`. Busca em src, test, docs/adr e configs do ESLint e do Babel: nenhuma referência.
- **Faro:** o `@grafana/faro-web-sdk` foi de 2.7.1 para 2.16.1 (dentro da faixa), que pede o `web-vitals` 6. É a única versão maior que mudou (5.3.0 para 6.2.3).

## Onde
partner-portal: `package.json`, `yarn.lock`

## Resultado / impacto
`yarn audit`: de 304 para 76 alertas (12 LOW, 60 MODERATE, 4 HIGH). Os que restam pedem versão maior e ficam para as próximas etapas. `yarn lint:fix`, `yarn test` (6567 testes) e `yarn build` passam. Testado no trunk: login com a conta ME, Minhas Integrações e Monitoramento > Execuções. No Dashboard, `/api/activities` e `/api/activities/stats` voltam 404 do gateway de upstream, sem relação com o diff.

## Aprendizado
Em `yarn dev` a observabilidade não carrega. Depois do deploy, conferir no Grafana que os dados e os web vitals do Faro seguem chegando.

## Imagens
Sem prints: sem mudança visual.
