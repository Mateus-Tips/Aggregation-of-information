---
data: 2026-12-21
ticket: PD-106322
ticket_url: https://me.pro.mercadoe.rocks/pd-106322
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/617
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [front]
---

# Resolutions de glob e minimatch das ferramentas de teste no Partner Portal

## Resumo
Fixei, via `resolutions`, versões seguras de `glob` e `minimatch` nas ferramentas de teste e formatação do partner-portal. O `yarn audit` caiu de 70 para 59 alertas.

## Problema
`cacache`, `js-beautify` e `editorconfig` traziam `glob` e `minimatch` em versões com alertas.

## Por que
Etapa 3 do [PD-106319](https://me.pro.mercadoe.rocks/pd-106319), depois da [PD-106321](../2026-12-21_PD-106321_resolutions-jest-junit-partner-portal/README.md). A etapa 4 é o [PD-106323](https://me.pro.mercadoe.rocks/pd-106323).

## Como
- **package.json:** 3 `resolutions` novas: `**/cacache/glob` e `**/js-beautify/glob` em `^14.0.6`, e `**/editorconfig/minimatch` em `^11.0.8`. São regras por caminho, então o `glob` 7/8 e o `minimatch` 3/5 do Nuxt e do Jest continuam iguais.
- **yarn.lock:** regenerado.
- Nenhum código da aplicação mudou.

## Onde
partner-portal: `package.json`, `yarn.lock`

## Resultado / impacto
`yarn audit`: de 70 para 59 alertas (9 LOW, 46 MODERATE, 4 HIGH). `yarn test` (373 suítes, 6923 testes) e `yarn build` passam. Os 4 High e os Moderate restantes vêm do Nuxt 2 / webpack 4 e só saem com upgrade de major. O `yarn contract:check` aponta 8 diferenças entre as fixtures e a spec de developer.me.com.br, as mesmas da develop; a correção está na [PD-106571](../2026-12-22_PD-106571_fixtures-contrato-apis-partner-portal/README.md).

## Imagens
Sem prints: sem mudança visual.
