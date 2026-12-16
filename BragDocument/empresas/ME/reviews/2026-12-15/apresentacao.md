Apresentei em 2026-12-15 com os slides (`slides.html`), seguindo o `roteiro.md`.

Projeto Partner Portal (iPaaS) -> Front, BFF, IntegrationHub -> Back e Infra
1- Router de eventos: como funciona (eProc → Redpanda → Router → `pending.executions` → Event Worker), de 1 pra 25 tópicos no trunk, módulo próprio e release em todo ambiente
2- primeiro fluxo de fornecedor: como funciona (ERP → Hub `price-catalog` → Supplier Catalogs API), Client ID no wizard, Swagger por versão e guia da V2 no developer portal
3- mapeamento sem perder campo: compose responde 422 e o problema aparece no próprio campo
4- telas: Minhas Integrações e Dashboard
5- também: Moura Dubeux (NCM/NBM), Farol no Hub e processo do repo (AGENTS.md, lint, paridade REST/MCP, prints no MR)

Projeto SSO Hipster -> Front
1- base de testes antes da migração: Playwright com a SSO API mockada, 25 E2E e 2 bugs achados (SAML e OpenID)

Segurança: Login Hipster, SSO Hipster e ME Identity
1- vulnerabilidades: Login de 1035 pra 358 alertas e SSO de 903 pra 302
2- XSS do `username`, token npm fora do repo, senha e telefone fora do log do Identity
3- dashboard Identity API no Grafana (print da seção Operações)
