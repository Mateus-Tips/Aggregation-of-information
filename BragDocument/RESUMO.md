# Brag document: como eu uso

Resumo pra compartilhar com o time. O detalhe do fluxo está em [`empresas/ME/README.md`](empresas/ME/README.md).

## O que é

Um registro das entregas, feito na hora em que cada task termina. Na review, em vez de lembrar do que fiz nos últimos 2 meses, eu junto o que já está escrito.

Resolve três coisas:

- **Memória:** o detalhe de uma task de 2 meses atrás não se perde (problema, decisão, número de validação).
- **Review:** o consolidado sai em minutos, agrupado por projeto.
- **Visão do todo:** dá pra ver tema, tipo de trabalho e volume por mês, não só a última semana.

## Estrutura

```
empresas/ME/
├── _templates/       moldes de task e consolidado
├── tasks/            uma pasta por task concluída (README + prints)
├── reviews/          uma pasta por review (consolidado, roteiro, slides)
├── metricas/         MRs por mês (CSV + resumo)
└── pendencias.md     o que está em andamento e ainda não virou task
```

Tudo em Markdown, datas em `YYYY-MM-DD` pra ordenar sozinho.

## Fluxo

1. **Task terminou** (MR mergeado): cria `tasks/YYYY-MM-DD_<TICKET>_slug/README.md` a partir do template.
2. **MR ainda aberto:** vai pro `pendencias.md`. Quando mergear, vira task e a linha sai.
3. **Chegou a review:** cria `reviews/YYYY-MM-DD/consolidado.md` com as tasks que ainda não estão em nenhum consolidado, agrupadas por projeto.
4. **Prepara a apresentação:** `roteiro.md` com blocos por tema e tempo de cada um, e slides se fizer sentido.
5. **Apresenta.** Pergunta sobre detalhe? Abre o README da task.

## Template da task

Cabeçalho (front matter) com o que dá pra filtrar depois:

```yaml
data: 2026-11-23
ticket: PD-12345
ticket_url: https://me.pro.mercadoe.rocks/pd-12345
mr:
  - <link do MR>   # um por repo
projeto: Partner Portal (iPaaS)
tipo: feature | bug | melhoria-ux | refactor | tech-debt | testes | observabilidade
camada: [front, bff, back, infra]
```

Seções do corpo:

| Seção | Pergunta que responde |
|-------|-----------------------|
| Resumo | O que eu falaria na review, em uma frase |
| Problema | O que estava errado ou faltando |
| Por que | Quem pediu, qual dor resolve |
| Como | Abordagem e decisões |
| Onde | Repos, telas, módulos |
| Resultado / impacto | O que mudou pro usuário ou pro time |
| Aprendizado | Opcional |
| Imagens | Prints antes/depois |

Regras que mantêm o texto confiável:

- Só entra o que está no MR ou no ticket. **Número sem fonte não entra.**
- Task ligada a outra (mesma história, MR que depende de outro) ganha link entre os READMEs.
- Print revisado antes de salvar, pra não levar dado sensível.

## Da task até a review

O consolidado é uma linha por task:

```markdown
## Partner Portal (iPaaS)
- [Problemas de mapeamento aparecem no próprio campo](../../tasks/.../README.md) · PD-12345 · melhoria-ux · front/bff
```

Com 60 tasks no período, apresentar uma por uma não cabe. O `roteiro.md` agrupa em 4 a 6 blocos por tema, cada um com:

- **Mensagem:** a frase que a pessoa tem que levar.
- **Como funciona:** diagrama simples quando o tema é arquitetura.
- **Pontos com o ticket do lado,** pra rastrear.
- **"Se perguntarem":** o que ainda falta ou o risco conhecido.

## Métricas

`metricas/mrs.csv` tem um MR por linha (data, repo, estado, título, cards), sem duplicar. O resumo mostra MRs por mês. A fonte principal é a aba Desenvolvimento dos cards no ME Pro, e o brag cobre o que não veio de lá.

## Agente de IA no fluxo

O README do brag é escrito como instrução, então um agente (Claude Code) segue o fluxo sozinho:

- **Registrar task:** mando o link do MR. O agente lê pelo `glab api`, confere se mergeou, se já está registrado, preenche o template, baixa os prints e commita.
- **Texto da daily:** levanta os MRs do dia anterior e monta um texto curto pra falar em voz alta.
- **Consolidado da review:** lista o que ainda não foi apresentado e agrupa por projeto.

Eu reviso o texto. O agente economiza a parte chata, não substitui a revisão.

## Pra começar

Não precisa de nada disso de uma vez. O mínimo que já funciona:

1. Uma pasta por task com o template acima, criada no dia que mergeia.
2. Na review, uma lista com link pra cada task.

O resto (pendências, métricas, roteiro, agente) veio depois, quando o volume pediu.
