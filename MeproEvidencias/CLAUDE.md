# Evidência e status no ME.PRO

O Mateus manda links de MR do GitLab. Para cada MR: achar o card no ME.PRO, testar de verdade quando for o caso, postar a evidência no card e mover o status para onde o código está.

Pendências da sessão anterior: `PENDENCIAS.md`.

## Regras do Mateus (obrigatórias)
- NUNCA usar nem citar Jira. Tudo pelo ME.PRO. Nunca imprimir token.
- Evidência = testar no TRUNK de verdade e anexar prints do trunk. Não basta reaproveitar prints do MR + pipeline.
- Mudança visual (front) SEMPRE leva print do trunk anexado, mesmo quando ele diz "não precisa ir a fundo".
- Prints em desktop 1920x1080: na aba que eu abri, `emulate` viewport `1920x1080x1` antes do print (não `resize_page`). Print mobile só quando a tarefa for específica de mobile.
- Comentário de evidência com print: OBRIGATÓRIO dizer com clareza que os prints estão em anexo no card, nomeando cada arquivo. Ex.: "Prints em anexo neste card: 01-x-trunk.png (o que mostra), 02-y-trunk.png (o que mostra)."
- Back/helm com "não precisa ir a fundo": MR + pipeline basta.
- No card, escrever só o que foi testado e o resultado. Nunca citar o que não foi testado ou não precisa de teste.
- No chat: direto e factual, sem saudação ("Nice", "Boaaa", "Valeuu" proibidos). Dizer o ambiente e se testou.
- Toda menção a card (chat e `PENDENCIAS.md`): chave + título + link, nunca só a chave. Ex.: [PD-93020 - Adicionar card fixo de criar integração](https://me.pro.mercadoe.rocks/pd-93020). Link = `https://me.pro.mercadoe.rocks/<chave minúscula>`. MR também com link.
- Não salvar os fluxos dele. Sem atribuição de IA em commit/MR.
- Chrome: usar o Chrome aberto dele (chrome-devtools MCP). Fechar as abas que eu abrir, não mexer nas dele. Celular: `emulate` viewport (NÃO `resize_page`, mexe na janela dele).
- Mudar dado compartilhado do trunk (ex.: suspender integração) só com o ok dele.

## Status = onde o código está
- MR draft/aberto = In Development; aberto não-draft = Code Review.
- develop mergeado e deploy no trunk ok (Deploy K8S/ArgoCD success) = Preparação para QA.
- Helm/redpanda mergeado na master = Preparação para QA.
- release/qa = Preparação para STG; release/stg = Preparation For Production; master/prod = Concluído.
- Libs (me-toolkit, SDKs): fluxo próprio, não mexer.

## ME.PRO MCP
- Vários cards: `searchIssues` jql `key in (PD-1, TASK-2)` (abas ["comentarios"] se precisar).
- `addComment` exige `idempotency_key` UUID válido (só hex). Não existe editar/apagar comentário.
- `getTransitions` + `transitionIssue`.
- Anexo: `prepareAttachmentUpload`, depois `curl -X PUT "<signed url>" -H "Content-Type: image/png" --data-binary @arquivo.png`, depois `addAttachment(upload_id)`.
- Cards dele: responsável e relator = "Mateus Antonio Rodrigues Lopes" (pelo nome), Time = "Time Ecossistemas".

## GitLab (glab)
- `glab api --hostname gitlab.miisy.me projects/<id>/merge_requests/<iid>`
- Pipeline do commit: `projects/<id>/repository/commits/<sha>/statuses?per_page=50`
- Ancestral: `projects/<id>/repository/merge_base?refs[]=<a>&refs[]=<b>`; se o resultado = a, a é ancestral de b.
- IDs: partner-portal 687, integration-hub 2911, helm plataforma/partner-portal 1589, helm redpanda 2396, me-sso-hipster 2010, observability/dashboards 2515. Path URL-encoded também serve (`devops%2Fhelm%2Fdata%2Fredpanda`).
- Sem Python na máquina: usar node para JSON.

## Trunk (Chrome)
- Login no portal: botão "Entrar com a conta ME" (Keycloak me-trunk loga sozinho; o uid da página some, conferir `location.href`).
- Dado que não existe: gerar requisição real (API key temporária em /apikeys, Basic key:secret em trunk.api.mercadoe.com, apagar depois).

## Versionamento
- Esta pasta fica no repo `Aggregation-of-information` (GitHub público, branch `main`). Depois de atualizar `PENDENCIAS.md` ou salvar prints: `git add MeproEvidencias && git commit -m "docs: ..." && git push origin main`.
- Repo é público: nunca salvar token, secret de API key, senha ou metadata com chave privada aqui.
