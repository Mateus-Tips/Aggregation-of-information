---
data: 2026-12-23
ticket: PD-106597
ticket_url: https://me.pro.mercadoe.rocks/pd-106597
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/631
projeto: Partner Portal (iPaaS)
tipo: testes
camada: [front, bff]
---

# E2E na sessão em cookie e varredura final do Partner Portal em Nuxt 4

## Resumo
Os testes E2E do Partner Portal passam a usar a sessão em cookie do Nuxt 4, e a varredura final das telas achou e corrigiu um botão coberto pelo rodapé no celular. É a etapa 8 da migração.

## Problema
Os E2E ainda não conheciam a sessão em cookie. Faltava também uma varredura final das telas migradas e fechar débitos da etapa 7 que eram regressão ou ajuste sem mudança de comportamento.

## Por que
Etapa 8 da migração ([PD-106589](https://me.pro.mercadoe.rocks/pd-106589)), depois da [PD-106596](../2026-12-23_PD-106596_port-telas-nuxt4-partner-portal/README.md). O MR entrou na branch `feature/PD-106589`, não na develop.

## Como
- **E2E, sessão:** `yarn test:e2e:login` abre um navegador para o login manual e salva a sessão, que `yarn test:e2e` reaproveita. Sem sessão salva válida, o setup usa `E2E_USER_*`; se a conta pedir OTP, para com uma mensagem clara. A verificação usa `GET /api/auth/me`, nada é lido do `localStorage`.
- **E2E, escritas:** as chamadas de limpeza em `apikeys.spec.js` e `webhooks.spec.js` mandam o `Origin` do app. Sem ele o BFF responde 403.
- **E2E, telas:** seletor da API Key atualizado, escolha da operação em Parâmetros (hoje obrigatória) e conferência de exclusão direto na lista da API.
- **Documentação:** `tests/e2e/README.md` explica as duas formas de login e quais specs gravam dados ou dependem de API que só responde dentro do cluster.
- **Ajustes da etapa 7:** título do modal de confirmação volta ao tamanho dos outros; removidos dois avisos do console no assistente de integração; textos do histórico de migração completados em `es-MX` e `pt-PT`, com um teste que falha se algum dos 6 idiomas perder uma chave; specs importam do `vitest` e o alias `@jest/globals` saiu; removidas as últimas referências a pacotes do Nuxt 2 em `src`.
- **Assistente no celular:** na etapa Teste, o botão "Executar teste" ficava atrás do rodapé fixo mesmo com a rolagem no fim. A página ganhou espaço no fim abaixo de 768px.

## Onde
partner-portal: `tests/e2e`, specs de unidade, assistente de integração, modal de confirmação, arquivos de idioma.

## Resultado / impacto
Vitest: 448 arquivos, 8.112 testes passando. Lint sem erro, `yarn build` e `yarn contract:check` ok. Playwright: 33 de 33 sobre o build de produção, com sessão e BFF simulados. `yarn audit --level high` sem item HIGH ou CRITICAL. Varredura por script no build de produção, com dados simulados: 48 rotas em 5 tamanhos e zoom de 200%, 6 idiomas, tema escuro, vazio, erro 500, carregando e rede lenta, 27 modais, menus, abas e filtros e a sessão expirada. O único problema que travava um fluxo foi o botão "Executar teste".

Limites e pendências:
- Os E2E, inclusive os que criam ou apagam dados, ainda não rodaram contra o trunk.
- A aparência das demais telas não foi conferida a olho.
- `minimatch` segue em 10.2.6 (moderado), porque `glob`, `readdir-glob` e `editorconfig` travam a versão 10.
- Próxima etapa: virada e deploy ([PD-106598](https://me.pro.mercadoe.rocks/pd-106598)).

## Imagens
Etapa Teste a 390px, com a rolagem no fim.

Antes:
![antes](01-antes.png)

Depois:
![depois](02-depois.png)
