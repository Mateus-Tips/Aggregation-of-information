# Roteiro da review 2026-12-15 (~14 min + 2 de folga)

Período 2026-11-04 → 2026-12-15. São 60 tasks, apresentadas em 5 blocos por tema, e não task por task. O detalhe de cada uma está no [consolidado](consolidado.md).

| Bloco | Tempo |
|-------|-------|
| 0. Abertura | 1 min |
| 1. iPaaS: Router de eventos | 3 min |
| 2. iPaaS: fornecedor no Hub, ponta a ponta | 2 min |
| 3. iPaaS: mapeamento e telas | 3 min |
| 4. SSO Hipster: testes que acharam bug | 2 min |
| 5. Segurança e observabilidade | 2 min |
| 6. Fechamento | 1 min |

---

## 0. Abertura (1 min)

> "Nesse período foram 60 entregas. A maior parte foi no Partner Portal: o Router de eventos saiu do zero, entrou o primeiro fluxo de fornecedor e o mapeamento parou de perder campo. No SSO Hipster, montei a base de testes, e ela já achou dois bugs. E teve uma frente de segurança no Login, no SSO e no Identity. Vou passar por tema."

---

## 1. iPaaS: Router de eventos (3 min)

**Mensagem:** um pedido criado no eProc já vira uma execução na fila, sem ninguém chamar a API.

**Slide "Como funciona" (abrir por ele):** eProc → Redpanda → **Router** → **fila `pending.executions`** → Event Worker. Em azul está o que eu fiz: o Router lê o evento do tópico, monta a mensagem com tenant, documento e chave, e publica na fila. A chave impede que o mesmo evento rode duas vezes. O Event Worker, que roda a integração do cliente, é o próximo passo.

- **Do zero até 25 tópicos no trunk.** Começou lendo só o `eproc-order-created` e logando (PD-104682). Hoje lê os tópicos de created, updated e deleted dos documentos do eProc: pedido, pré-pedido, contrato, nota, requisição, cotação etc. (PD-104685, PD-105017, PD-105018).
- **Cada evento vira uma mensagem na `pending.executions`,** num formato único que o Router e o Schedule publicam e o Event Worker consome. A chave de idempotência é montada dentro da classe (PD-104683, PD-104944).
- **Módulo próprio:** a mesma imagem do Hub sobe só o Router, no mesmo modelo do Scheduler, sem Mongo nem API (PD-104972, PD-105464). Deployment e usuário no Redpanda em PD-104684.
- **Release em todo ambiente:** o Jenkinsfile atualiza a imagem do Router e do Scheduler em qa, stg, uat e prod, junto com a do Hub (PD-105610, PD-105611). Junto, o timeout da pipeline subiu pra 45 min, porque a develop não chegava mais em trunk (PD-105609).
- **Cada tipo de documento diz quais eventos o Router escuta,** e o `GET /v1/document-types` devolve a lista. A tela de criar integração de eventos usa isso (PD-105079).
- *Se perguntarem:* ainda só está ligado no trunk. O pod tem limite de 512Mi com 25 consumers, e vale acompanhar a memória.

---

## 2. iPaaS: fornecedor no Hub, ponta a ponta (2 min)

**Mensagem:** o primeiro fluxo de fornecedor passou por 4 repos e chegou no developer portal.

**Slide "Como funciona" (abrir por ele):** o ERP do fornecedor manda o catálogo, o **Hub (`price-catalog`)** converte pelo mapeamento e envia pro bulk V2 da Supplier Catalogs API. O comprador de destino não vem na chamada: o fornecedor escolhe uma vez no **wizard**. Os campos do mapeamento vêm do **spec da V2**, que agora é publicado no developer portal junto com o guia.

- **Hub:** o `price-catalog` é o primeiro documento inbound de fornecedor e envia o catálogo de preço pro bulk V2 da Supplier Catalogs API (PD-105230).
- **Wizard:** o Client ID do comprador virou "Configuração do fluxo" e saiu da URL e dos exemplos de chamada (PD-105231).
- **Plataforma:** o build passou a gerar um Swagger por versão de API, e a pipeline publica todas as versões no devspace. Antes só a v1 saía, e nenhuma API do developer portal tinha `/v2` (PD-105645, PD-105646, PD-105647).
- **Developer portal:** guia da V2 do bulk em pt e en (PD-105232).
- *Se perguntarem:* a pipeline nova está na `me-beta`. Falta promover pra master.

---

## 3. iPaaS: mapeamento e telas (3 min)

**Mensagem:** o mapeamento não perde mais campo sem avisar, e o portal ficou mais fácil de usar.

- **Mapeamento:**
  - O compose descartava um campo quando havia conflito e só devolvia um warning. Agora responde 422 com todos os campos afetados, e nada é gravado com perda (MW-93307).
  - No portal, o problema aparece no próprio campo: vermelho segura a etapa, amarelo é aviso (MW-93308). Regressão nos 3 fluxos, 16 fluxos já criados e 117 execuções inbound sem regressão.
  - Objeto único e projeção da mesma lista agora se juntam (MW-92706), e o JSONata parou de ganhar parênteses a cada salvar (MW-92890).
- **Telas:**
  - Minhas Integrações: busca, total, "Limpar filtros", status padronizados, contraste acima de 4,5:1, card de criar, card clicável inteiro e skeleton sem pulo de layout (MW-93182, MW-93020, MW-93424, PD-93811).
  - Assistente: as melhorias do Raio-uX nas 5 etapas, e confirmação antes de apagar trabalho ou editar integração suspensa (MW-93320, PD-93612).
  - Dashboard com KPIs mais claros e legível no celular (PD-93612, PD-105558).
- **Também:**
  - Moura Dubeux: NCM/NBM (`taxClassification`) no mapeamento do pré-pedido e do pedido (PF-93502, PF-93503).
  - O header longo não estoura mais o detalhe do Tráfego (PF-93592).
  - O Hub guarda o Farol de Integração por organização (PD-105510).
  - No processo do repo, o `AGENTS.md` caiu de 314 pra 55 linhas, com guias por domínio. Entraram também lint pra problemas repetidos do review, teste de paridade REST/MCP e prints obrigatórios no MR de tela (PD-93607, PD-93608, PD-105224, PD-105497).

**Mostrar:** os prints de mapeamento no campo e de Minhas Integrações com busca (slides 6 e 7).

---

## 4. SSO Hipster: testes que acharam bug (2 min)

**Mensagem:** o SSO ganhou testes antes da migração pra Nuxt 4, e eles já acharam dois bugs.

- **Base:** `AGENTS.md` e uma ADR com a estratégia de testes (TASK-81929). O Cypress, que só tinha um placeholder, deu lugar ao Playwright, com a SSO API sempre mockada: nenhum teste grava em backend real (PD-105331).
- **Unitários focados** no contrato da API e na validação dos formulários (PD-105344).
- **E2E de SAML, OpenID e ligar/desligar o SSO:** hoje são 25 cenários (PD-105399, PD-105598, PD-105828).
- **Bugs achados e corrigidos:**
  - O formulário SAML perdia os dados depois do upload do XML. O OpenID tinha o mesmo problema (PD-105438).
  - No OpenID, o erro de campo obrigatório não sumia, e o salvar ficava travado (PD-105824).
- Observabilidade de jornada no Faro, como no login (PD-105433).

---

## 5. Segurança e observabilidade (2 min)

**Mensagem:** menos vulnerabilidade, nenhum segredo no repo e nenhum dado sensível no log.

- **Login Hipster:** o `yarn audit` caiu de 1035 pra 358 alertas, de 47 pra 2 critical e de 546 pra 122 high (PD-105798). Depois vieram `axios`, `minimatch` e `tmp` (PD-106045, PD-106046). Os 2 critical que sobraram são do `tar` 6, preso pelo Nuxt 2.
- **SSO Hipster:** de 903 pra 302 alertas, entre o lockfile e as `resolutions` (PD-105343, PD-105346).
- **XSS:** o `username` repetido na URL escapava do escape do i18n, achado na auditoria de segurança (PF-94719).
- **Token npm** tirado do `.npmrc` do Login (PF-94718). A revogação no Nexus fica com o SRE.
- **Identity:** senha, secret, token e telefone não aparecem mais no log. Um request novo com campo sensível sem máscara quebra o build (MW-92969, MW-93072).
- **Dashboard Identity API no Grafana:** operações, rotas, pods, dependências e erros (PD-93540).

**Mostrar:** o print da seção Operações do dashboard (slide 11). **Não mostrar** a seção de dependências e logs, porque aparece IP interno e host de prod.

---

## 6. Fechamento (1 min)

> "Resumindo: o Router de eventos já transforma evento do eProc em execução no trunk, e o primeiro fluxo de fornecedor chegou no developer portal. O mapeamento não perde mais campo sem avisar. O SSO tem base de testes, que já achou dois bugs. E o Login, o SSO e o Identity ficaram com menos vulnerabilidade e sem segredo nem dado sensível em repo e log."

**Em andamento, se perguntarem:**
- Farol no portal, etapas 1 e 2 (PD-105511, PD-105512).
- Métrica de flows por workflow no Hub (PD-106194).
- Axios, observabilidade e deps sem uso no SSO (PD-105430, PD-106047).
- O `.npmrc` do partner-portal, da PF-94718 (!597).

---

## Se faltar tempo, cortar nesta ordem
1. "Também" do bloco 3 (só citar a Moura Dubeux).
2. O bloco 2 vira uma frase: "primeiro fluxo de fornecedor, do Hub até o developer portal".
3. Os números do SSO no bloco 5.
