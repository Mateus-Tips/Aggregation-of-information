---
data: 2026-12-23
ticket: PD-106595
ticket_url: https://me.pro.mercadoe.rocks/pd-106595
mr:
  - https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/628
projeto: Partner Portal (iPaaS)
tipo: refactor
camada: [front, bff]
---

# Layouts, navegação e login no Nuxt 4 do Partner Portal

## Resumo
Layouts, cabeçalho, menu, login, tela sem acesso e tela de erro voltam a funcionar no Nuxt 4 com a sessão em cookie. É a etapa 6 da migração Nuxt 4 / Vue 3. O MR também corrige a sessão antiga que podia voltar depois de trocar de organização ou sair, quando outra aba tinha chamada em andamento.

## Problema
O Nuxt 4 não lê mais `layout`, `middleware` nem `head()` de dentro do componente. Com isso o shell do portal (layouts, cabeçalho, navegação e login) deixou de funcionar. Além disso, a sessão antiga podia voltar depois de trocar de organização ou sair, se outra aba tivesse chamada em andamento.

## Por que
Etapa 6 da migração ([PD-106589](https://me.pro.mercadoe.rocks/pd-106589)), depois da [PD-106594](../2026-12-22_PD-106594_componentes-me-nuxt-ui-partner-portal/README.md). O MR entrou na branch `feature/PD-106589`, não na develop.

## Como
- **Layouts:** `modules/page-layouts.js` escolhe o layout pela rota e `src/plugins/09.head.js` mantém o `head()` das páginas.
- **Permissão:** a regra de DEVELOPER virou middleware global e vale para toda rota fora do layout `hero`, inclusive link direto e recarga.
- **Sessão:** `src/utils/shared/sessionLock.js` acompanha as chamadas de todas as abas. Trocar de organização ou sair cancela as chamadas, espera e recarrega as outras abas. Se o botão Voltar trouxer uma página de antes da troca ou da saída, ela também recarrega.
- **Organização e token:** `/api/auth/me` compara a organização do usuário com a do token e renova o token se forem diferentes. Sem conseguir renovar, responde 503.
- **Logout:** passou de GET para POST em `/api/auth/logout`, com a proteção de CSRF que já existe.
- **Erro:** `src/error.vue` atende 404, 500 e 503. Com o login fora do ar, mostra "Tentar novamente".
- **Estilos e tema:** o CSS do eds-next entra antes do `main.scss`. O portal fica sempre claro: o color mode do Nuxt UI foi desligado.
- **Acessibilidade:** itens do perfil viraram botões, fechar o perfil devolve o foco ao avatar e o cartão do perfil rola em tela baixa.
- **Merge da develop:** rota `/api/integrations/api-keys` (etapa de API key do assistente, TASK-105054) entrou no BFF com a mesma regra de sessão e CSRF das demais.

## Onde
partner-portal: `modules/page-layouts.js`, `src/plugins/09.head.js`, `src/utils/shared/sessionLock.js`, `src/error.vue`, middleware `developer.global.js`, BFF (`/api/auth/me`, `logout.post.js`), `nuxt.config.js`, `Jenkinsfile`.

## Resultado / impacto
Comando do Jenkinsfile: 301 arquivos e 4951 testes. Suíte inteira contra a base: nenhum teste passou a falhar, e os arquivos que falham caíram de 140 para 131 (são telas da Etapa 7). Em duas abas (Chromium, servidor real e Keycloak simulado), sem a correção a organização antiga voltou em 6 de 6 trocas e a sessão em 3 de 3 saídas. Com ela, 17 de 17 trocas e 14 de 14 saídas ficaram corretas.

Limites e pendências do MR:
- Se outra aba travar por mais de 5 segundos, a troca segue sem esperar por ela. Em 4 testes a sessão antiga não voltou, mas continua possível em teoria. Fechar de vez exige uma geração da sessão no servidor.
- Ao trocar de organização ou sair, todas as abas recarregam direto, sem o aviso de "sair da página", e perdem texto não salvo (decisão de 2026-12-23).
- `yarn build` ainda falha por `v-model` em prop em `WorkflowLoadDetails.vue` e `WorkflowDetails.vue`, telas da Etapa 7. O erro é o mesmo sem a mudança do tema.
- Fora do escopo: conteúdo das páginas (Etapa 7), login com o Keycloak real e E2E.

## Imagens
Sessão simulada; "antes" é a develop e, em "depois", o miolo é um texto fixo porque as páginas são da Etapa 7. Prints no upload do MR:
- [cabeçalho, perfil e layout de integrações](https://gitlab.miisy.me/partner-ecosystem/partner-portal/-/merge_requests/628) (`/uploads/547635008822b1a39e8b273b64aa3fea/mr-header.png`)
- login, sem acesso e 404 (`/uploads/9c91735aedeb8424372782ca03f98f30/mr-pages.png`)
- 390x844 (`/uploads/39d65543df9f8132145d137f1545c11f/mr-mobile.png`)
- 503, zoom de 200%, perfil pelo teclado e 768px (`/uploads/432c977a19ebcb85f0d92cdaacea5c1e/mr-extra.png`)
- sistema no tema escuro (`/uploads/e0c01e3f4f4480d03cc70f524aba44f8/mr-dark.png`)
