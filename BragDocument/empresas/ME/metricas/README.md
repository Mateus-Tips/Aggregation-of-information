# MRs por mês

Atualizado em 2026-12-29. Lista completa em [`mrs.csv`](mrs.csv).

| Mês | MRs |
|-----|----:|
| 2025-10 | 2 |
| 2025-11 | 3 |
| 2025-12 | 15 |
| 2026-01 | 20 |
| 2026-02 | 9 |
| 2026-03 | 20 |
| 2026-04 | 14 |
| 2026-05 | 20 |
| 2026-06 | 51 |
| 2026-07 | 34 |
| 2026-08 | 49 |
| 2026-09 | 62 |
| 2026-10 | 45 |
| 2026-11 | 29 |
| 2026-12 | 96 (36 até dia 10, mais 7 do brag em 15/12, 3 em 16/12, 2 em 17/12, 1 em 18/12, 10 em 21/12, 7 em 22/12, 7 em 23/12, 17 em 28/12 e 6 em 29/12) |
| **Total** | **469** |

## Como foi montado

- **ME Pro:** aba Desenvolvimento dos cards com responsável = eu. Entram só os MRs com autor Mateus Lopes (ficam fora os MRs de release do ME Services, como "STG to PROD"). Mês pela data do MR no ME Pro (`quando`).
- **BragDocument:** links do campo `mr` das tasks. Mês pela `data` da task. Só usado quando o MR não veio do ME Pro (17 casos, quase todos de novembro).
- Sem duplicar: o mesmo MR aparece em vários cards e conta uma vez, pela URL.
- Coluna `fonte` do CSV: `mepro`, `brag` ou `mepro+brag`.

Limites: MR de card que não está comigo como responsável fica fora.

Conferência (2026-12-10): 115 cards relidos no ME Pro (os 100 suspeitos da primeira coleta + 15 aleatórios), 127 MRs. Nenhum faltando, data e estado batem. CSV sem duplicado e com todos os MRs das duas fontes.
