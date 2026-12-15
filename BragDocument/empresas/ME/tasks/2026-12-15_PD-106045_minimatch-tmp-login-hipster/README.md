---
data: 2026-12-15
ticket: PD-106045
ticket_url: https://me.pro.mercadoe.rocks/pd-106045
mr:
  - https://gitlab.miisy.me/identity/meweb/me-login-hipster/-/merge_requests/177
projeto: Login Hipster
tipo: tech-debt
camada: [front]
---

# minimatch e tmp corrigidos via resolutions no Login Hipster

## Resumo
Forcei versões corrigidas de `minimatch` e `tmp` no me-login-hipster via `resolutions`, sem mexer em Nuxt, Vue nem em dependência travada pelo Nuxt 2. Os high do `yarn audit` caíram de 122 para 115.

## Problema
O `yarn audit` da develop ainda acusava 3 advisories HIGH de ReDoS no `minimatch` 3.0.8 e path traversal HIGH mais escrita arbitrária LOW no `tmp` 0.0.33.

## Por que
Etapa 2 da limpeza de vulnerabilidades do Login Hipster, depois da [PD-105798](../2026-12-10_PD-105798_lockfile-vulnerabilidades-login-hipster/README.md). Próxima etapa: [PD-106046](../2026-12-15_PD-106046_axios-login-hipster/README.md).

## Como
- **`package.json` (`resolutions`):** `**/postcss-url/minimatch` em `^3.1.4` (3.0.8 vira 3.1.5) e `**/external-editor/tmp` em `^0.2.6` (0.0.33 vira 0.2.7). Mesma linha de versão, `me-toolkit` 2.79.0 mantido.
- **`yarn.lock`:** `minimatch@3.0.8`, `tmp@0.0.33` e `os-tmpdir` saem do lockfile.
- **Teste do `tmp`:** smoke test local do `external-editor` com `tmp@0.2.7`, criando, lendo e limpando o arquivo temporário (`tmpNameSync` segue igual).

## Onde
me-login-hipster: `package.json`, `yarn.lock`

## Resultado / impacto
`yarn audit --summary` (low/moderate/high/critical): 52/201/122/2 na develop para 51/201/115/2. Sem mudança visual. `yarn eslint`, `yarn test` (36 suites, 411 testes) e `yarn build` passam.

O `tmp` só entra via `nuxt > @nuxt/telemetry > inquirer > external-editor` (prompt de CLI), não roda no runtime do app. O `minimatch@9.0.9` (via `@vue/test-utils`, só em teste) segue com 2 advisories MODERATE, porque a correção é só na 11.x (troca de major, fora do escopo). O critical restante é o `tar` 6, travado pelo Nuxt 2.

## Imagens
Sem prints (sem mudança visual).
