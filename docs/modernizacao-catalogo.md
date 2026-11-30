# Modernização do catálogo de Umbra Trail

Base `f10163b`. O seletor lista 19 fases carregáveis. O catálogo de resumos
contém 27 capturas, incluindo oito variantes. A ordenação real é por
`chapterId` e `stageId` no seletor.

| Ordem | ID | Inventário e situação inicial |
| ---: | --- | --- |
| 1 | `stage.aguas.coracao-corrompido` | Mapa autoral, apresentação integrada ao capítulo Águas |
| 2 | `stage.aguas.igapo-das-memorias` | Ambiente autoral com variantes Ribeirinho e Sombrio |
| 3 | `stage.corrupted.minas` | Etapa 9.18, variantes Abandonada e Corrompida |
| 4 | `stage.final.palacio-do-credor` | Palácio autoral, variantes Decadência e Corrompido |
| 5 | `level_08_paradiso` | Jardins das Flores Veladas, variantes Natural e Corrompida |
| 6 | `stage.raiz-do-mundo.santuario` | Floresta das Raízes, mapa e apresentação autorais |
| 7 | `level_01_forgotten_passage` | Etapa 9.20 |
| 8 | `level_01_vestibule` | Etapas 9.21 e 9.21.1 |
| 9 | `level_02_nave` | Etapa 9.22, homologação informada pelo responsável |
| 10 | `level_03_vigrid_streets` | Legado, 9.23 |
| 11 | `level_04_colosseum` | Legado, 9.24 |
| 12 | `level_05_clocktower` | Legado, 9.25 |
| 13 | `level_06_inferno` | Legado, 9.26 |
| 14 | `level_07_witches_crypt` | Legado, 9.27 |
| 15 | `level_09_limbo` | Legado, 9.28 |
| 16 | `level_10_ithavoll` | Legado, 9.29 |
| 17 | `verse_01_atrium` | Legado, 9.30 |
| 18 | `verse_02_galeria` | Legado, 9.31 |
| 19 | `verse_03_santuario` | Legado, 9.32 |

## Checklist

- [ ] 9.23 Ruas de Vigrid, oclusão e profundidade
- [ ] 9.24 Coliseu, composição setorial e ambiência espacial
- [ ] 9.25 Torre do Relógio, mecanismos ambientais sincronizados
- [ ] 9.26 Inferno, lava, atmosfera e qualidade
- [ ] 9.27 Cripta das Bruxas, narrativa ambiental
- [ ] 9.28 Limbo
- [ ] 9.29 Ithavoll
- [ ] 9.30 Átrio dos Ecos
- [ ] 9.31 Galeria Sombria
- [ ] 9.32 Santuário Proibido
- [ ] 9.33 Consolidação

## Componentes e limites

- `LegacyStageAdapter` vincula as apresentações sem mudar o formato nem
  o encadeamento. `StageVisualRegistry` resolve recursos, variantes e o
  fallback de adversários. O Coração Corrompido já possui mapa e recursos
  declarativos próprios no capítulo Águas. O antigo Paradiso já é um
  módulo autoral migrado e aparece uma vez no seletor.
- A composição determinística valida tiles, adjacência e reservas. O
  renderer mantém a ordem visual, lotes de tiles, partículas, gradientes
  e orçamento de efeitos. O World Lab projeta os recursos e o pipeline
  mede a prévia. A captura estática não mede combate ou memória de GPU.
- Os modos procedurais gerados usam presets e ficam fora das 19 entradas.
  Avisos de posição e peculiaridades de ondas/emboscadas legadas são parte
  da caracterização e ficam fora do escopo artístico.

## Evolução

Base após a 9.22, 197.455 linhas de produção, 24.508 de testes e 1.243 testes
em 104 suítes. A contagem usa fontes TS/JS em `src` e `scripts`; testes em
`src/tests`. Documentação e assets são contabilizados à parte.
