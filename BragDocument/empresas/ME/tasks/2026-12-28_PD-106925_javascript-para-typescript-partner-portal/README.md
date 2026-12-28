---
data: 2026-12-28
ticket: PD-106925
ticket_url: https://me.pro.mercadoe.rocks/pd-106925
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/639
projeto: Partner Portal (iPaaS)
tipo: tech-debt
camada: [front, bff]
---

# Arquivos JavaScript do Partner Portal para TypeScript

## Resumo
Os `.js` do Partner Portal (utils, constants, services, stores, plugins e servidor) agora são TypeScript em modo strict. Nenhuma tela, rota ou texto muda.

## Problema
O portal tinha esses arquivos em JavaScript, sem checagem de tipos.

## Por que
Card pai da conversão. O MR reúne as quatro etapas já revisadas e mergeadas na branch `feature/PD-106925`.

## Como
Quatro etapas, cada uma com MR e task própria:
- [PD-106927](../2026-12-28_PD-106927_typescript-base-partner-portal/README.md): base, checagem de tipos e lint (!635).
- [PD-106928](../2026-12-28_PD-106928_typescript-utils-constants-enums-partner-portal/README.md): utils, constants e enums (!636).
- [PD-106929](../2026-12-28_PD-106929_typescript-services-stores-plugins-partner-portal/README.md): services, stores, plugins e middleware (!637).
- [PD-106930](../2026-12-28_PD-106930_typescript-bff-servidor-modulos-partner-portal/README.md): servidor, BFF e Nitro (!638).

Segundo o MR:
- **Jenkins:** o estágio Typecheck, que estava desligado, passa a rodar.
- **Lint:** proíbe `any` em TypeScript e arquivo `.js` novo em `src/` e `server/`, fora os mixins.
- **Fora do escopo:** as telas `.vue` e os mixins ficam para o [PD-106926](https://me.pro.mercadoe.rocks/pd-106926), já em Composition API com TypeScript. Os testes continuam em JavaScript. Bugs antigos que a tipagem mostrou foram anotados e não entram, para não misturar correção com conversão.

## Onde
partner-portal: `src`, `server` e `modules`.

## Resultado / impacto
Nada muda para o usuário. Deploy sem Helm nem variável nova; caminho de volta é reimplantar a tag anterior. Segundo o MR: lint, checagem de tipos, 8.420 testes unitários, `contract:check` e build passaram; servidor antigo e novo deram as mesmas respostas em todas as rotas sem sessão; com serviços simulados, a `develop` e a branch deram o mesmo resultado em 164 casos de tela (desktop e celular), 111 cenários de fluxo, 8.194 comparações de rotas `/api/*` com sessão e 54 cenários de sessão no servidor; os 33 testes E2E passaram.

## Imagens
Sem prints: sem mudança de tela.
