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

- [x] 9.23 Ruas de Vigrid, oclusão e profundidade. Implementação validada.
- [x] 9.24 Coliseu, composição setorial e ambiência espacial. Implementação validada.
- [x] 9.25 Torre do Relógio, mecanismos ambientais sincronizados. Implementação validada.
- [x] 9.26 Inferno, lava, atmosfera e qualidade. Implementação validada.
- [x] 9.27 Cripta das Bruxas, narrativa ambiental. Implementação validada.
- [x] 9.28 Limbo. Implementação validada.
- [x] 9.29 Ithavoll. Implementação validada.
- [x] 9.30 Átrio dos Ecos. Implementação validada.
- [x] 9.31 Galeria Sombria. Implementação validada.
- [x] 9.32 Santuário Proibido. Implementação validada.
- [x] 9.33 Consolidação. Implementação validada.
- [x] 9.34 Interface responsiva e catálogo. Implementação, testes e publicação registrados abaixo.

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

### 9.34 Interface, responsividade e catálogo

- [SPEC](../SPEC/2026-11-30-etapa-9-34-interface-catalogo.md) ·
  capturas comparativas em
  [before](screenshots/evidence/etapa-9-34/before/forja.png) e
  [after](screenshots/evidence/etapa-9-34/after/forja-1280x720.png).
- A retomada preservou as alterações válidas que já estavam no worktree da
  `main` e corrigiu o ponto de interrupção: o encounter opcional agora é
  tratado como ausente sem bloquear a montagem do catálogo. O layout
  compartilhado mede pilhas e fileiras; tutorial, diálogo, HUD, loja,
  catálogo e Forja passaram a acomodar conteúdo em seus painéis.
- O catálogo separa criaturas, personagens jogáveis, NPCs das fases
  carregáveis e armas. As criaturas usam identidades de gameplay e entradas
  nomeadas para encontros próprios; variações visuais de Afinidade/Aplauso
  não geram duplicatas sem nome. O inventário inclui Sevido e chefes
  carregáveis, sem referências não encontradas como Jubileus.
- A introdução usa o botão COMEÇAR, confirmado por teclado, ponteiro e toque.
  Abas e submenus usam o fundo florestal comum. Não houve alteração nos
  adversários originais nem nas mecânicas de combate.
- Chromium verificou a Forja em 1920×1080, 1366×768, 1280×720, 1024×768,
  390×844 e 844×390; também verificou conteúdo contido, todas as abas,
  paginação de NPCs, criação de personagem, modos de jogo, início do jogo,
  diálogo de fase e abertura da loja. As capturas antes / depois estão
  preservadas em
  [screenshots/evidence/etapa-9-34](screenshots/evidence/etapa-9-34).
- Fechamento validado: gates, build (inclui typecheck), 116 suítes / 1.279
  testes, validador do Pages (95 arquivos, 94 assets, 92 URLs), auditoria dos
  registros e `git diff --check`. Não há script de lint configurado. Jest
  terminou com código 0, mas avisou que forçou a saída de um worker.
- Publicado no Pages a partir do commit `5c0c706`. O
  [workflow 15](https://github.com/gguisandim/dsai-ap1-2Drogue/actions/runs/46565796974)
  passou nos dois jobs (regressão, build/validação e deploy). A URL
  [GitHub Pages](https://gguisandim.github.io/dsai-ap1-2Drogue/) retornou HTTP
  200 e o bundle da aplicação também retornou HTTP 200 após a publicação.

### 9.33 Consolidação

- As 19 fases carregam pelo fluxo de jogo individual. O mesmo fluxo carrega
  as oito variantes explícitas. As 27 imagens do seletor são PNG de 460 × 250.
  Dez resumos padrão mudaram; Torre do Relógio e Inferno passaram a usar as
  capturas finais já versionadas nas evidências. As oito variantes seguem
  com suas imagens anteriores.
- Os dados legados das dez fases foram comparados com `f10163b`. As
  diferenças ficam nas decorações. O teste fixa a assinatura de mapa,
  adversários, emboscadas, itens, saídas e música, verifica a resolução de
  dez atlas distintos e compara o mapa de sprites inimigos com a referência.
  A operação não modificou os arquivos de entidades, combate, IA, simulação
  ou progressão.
- Os dez atlas SVG são arte original da operação. Os PNG foram renderizados
  no jogo, usando também recursos existentes, cuja procedência continua no
  [README](../README.md#créditos-e-licenças). O projeto não inclui licença
  própria para sua arte original.
- Fechamento com 199.173 linhas de produção (+1.718) e 25.479 de testes
  (+971). As ampliações são usadas pelo jogo, World Lab e captura.
- Validação final: 17 testes dirigidos, 1.268 testes em 115 suítes,
  gates, build, validador do Pages, auditoria de segredos e diff.
- Os resultados por fase medem a prévia WebGL estática. O custo de montagem
  aumentou em várias composições e a Cripta apresentou variação entre
  amostras. Combate, movimento, memória de GPU e homologação visual humana
  continuam sem medição ou confirmação nesta operação.

### 9.27 Cripta das Bruxas

- Checkpoint de retomada. A implementação de Inferno em `0a41e0a` já
  estava na main remota. As SPECs locais `13b65e6` e `a6349a2` antecediam
  a implementação não commitada da Cripta, incluindo renderização,
  atlas, composição e testes. O diretório de evidências tinha uma
  prévia. O PNG oficial da etapa ainda precisava ser atualizado.
- O cenário usa cinco conjuntos narrativos decorativos, com 18 adereços
  adicionais, 11 grupos de animação e 12 descritores de efeitos. A
  apresentação dos adversários resolve para a referência legada integral.
- [Antes](evidence/etapa-9-27/antes.png) ·
  [Depois](../src/assets/stage-summaries/level-07-witches-crypt--default.png).
  Três amostras WebGL por configuração. Montagem mediana 12,9 → 100,5 ms,
  heap JS 45,90 → 45,43 MiB e frame mediano 16,7 ms em ambas. A amostra
  moderna variou de 14,9 a 60,0 FPS médios, com p95 entre 17,0 e 400,2 ms.
  O legado também teve um outlier (36,5 FPS médios). A dispersão impede
  uma conclusão sobre FPS sustentado. A versão moderna montou 1.083
  objetos, com 34 de 43 efeitos ativos, sem medição de combate ou GPU.
- 20 testes dirigidos e 1.262 testes em 109 suítes. Build, gates e
  validação do Pages aprovados. A prévia anterior foi preservada em
  [previa-opencode.png](evidence/etapa-9-27/previa-opencode.png).
- Publicada na main e no Pages como `4f05cd1`, com
  [execução 46543409546](https://github.com/gguisandim/dsai-ap1-2Drogue/actions/runs/46543409546).

### 9.28 Travessia do Limbo

- [SPEC](../SPEC/2026-11-30-etapa-9-28-limbo.md) ·
  [Antes](evidence/etapa-9-28/antes.png) ·
  [Depois](../src/assets/stage-summaries/level-09-limbo--default.png).
- O atlas distingue as plataformas e o vazio. Seis balizas de beira
  são distribuídas com espaçamento e reservas. Portais, relógios e
  detritos reutilizam o controlador de animações.
- Três amostras WebGL por configuração. Montagem mediana 23,7 → 48,0 ms,
  heap JS 46,08 → 45,77 MiB e frame mediano 16,7 ms em ambas.
  FPS médio mediano de 60 nas duas apresentações. Pior FPS instantâneo
  de 58,8 → 58,5. A configuração final montou 1.051 objetos,
  25 de 29 efeitos ativos e três grupos de animação. Sem medição em combate.
- 9 testes dirigidos e 1.263 testes em 110 suítes. Build, gates, validação
  do Pages, auditoria de segredos e whitespace aprovados.
- Publicada em `dc7f736`. [Deploy do Limbo](https://github.com/gguisandim/dsai-ap1-2Drogue/actions/runs/46545017236).

### 9.29 Torre de Ithavoll

- [SPEC](../SPEC/2026-11-30-etapa-9-29-ithavoll.md) ·
  [Antes](evidence/etapa-9-29/antes.png) ·
  [Depois](../src/assets/stage-summaries/level-10-ithavoll--default.png).
- O atlas dourado, os feixes e a rotação do selo preservam
  integralmente o `LevelDefinition` original. O registro de adversários
  continua legado e a cena não introduz encontros.
- Três amostras WebGL por configuração. Montagem mediana 13,0 → 20,1 ms,
  heap JS 45,24 → 45,86 MiB, frame mediano 16,7 ms, p95 16,9 ms e
  FPS médio mediano perto de 60 nas duas apresentações. A configuração
  final montou 1.040 objetos, 20 de 22 efeitos ativos e três animações.
- 9 testes dirigidos e 1.264 testes em 111 suítes. Build, gates, validação
  Pages, auditoria de segredos e whitespace aprovados.

### 9.30 Átrio dos Ecos

- [SPEC](../SPEC/2026-11-30-etapa-9-30-atrio-ecos.md) ·
  [Antes](evidence/etapa-9-30/antes.png) ·
  [Depois](../src/assets/stage-summaries/verse-01-atrium--default.png).
- O pacote de apresentação e a composição com reservas atendem a primeira
  seção. O fluxo legado direto usa a mesma resolução visual do seletor.
  A porta leste e os adversários mantêm os dados de origem.
- Em três amostras WebGL por configuração, montagem mediana 29,8 → 47,9 ms,
  heap JS 46,89 → 45,37 MiB, frame mediano 16,7 ms em ambas. A versão
  atual montou 1.023 objetos e 15 efeitos ativos, com atividade variável
  entre amostras de FPS. Sem medição em combate.
- 9 testes dirigidos e 1.265 testes em 112 suítes. Build, gates, Pages,
  auditoria de segredos e whitespace aprovados.

### 9.31 Galeria Sombria

- [SPEC](../SPEC/2026-11-30-etapa-9-31-galeria-sombria.md) ·
  [Antes](evidence/etapa-9-31/antes.png) ·
  [Depois](../src/assets/stage-summaries/verse-02-galeria--default.png).
- Ardósia, arcos e lanternas frias acompanham a névoa do corredor.
  O pacote do Átrio foi reutilizado. Duas portas e cinco adversários
  da emboscada preservados.
- Em três amostras WebGL por configuração, montagem mediana 33,4 → 52,5 ms,
  heap JS 47,03 → 48,16 MiB, frame mediano 16,7 ms em ambas e
  FPS médio mediano 60 em ambas. Uma amostra moderna teve uma pausa
  de inicialização. 1.028 objetos finais, 18 de 19 efeitos ativos.
- Validação: 9 testes dirigidos, 1.266 testes em 113 suítes, gates, build,
  validador do Pages, auditoria de segredos e verificação de whitespace.
- GitHub Pages confirmou `16ecb0f` por [execução manual do workflow
  existente](https://github.com/gguisandim/dsai-ap1-2Drogue/actions/runs/46550404857).

### 9.32 Santuário Proibido

- [SPEC](../SPEC/2026-11-30-etapa-9-32-santuario-proibido.md) ·
  [Antes](evidence/etapa-9-32/antes.png) ·
  [Depois](../src/assets/stage-summaries/verse-03-santuario--default.png).
- Alvenaria escura, inscrições em bronze e luz dourada identificam a
  câmara da chave. A primeira inspeção detectou baixo contraste entre
  parede e piso. O atlas final escurece a alvenaria e distingue o relevo.
- Três amostras WebGL por configuração. Montagem mediana 20,9 → 39,2 ms,
  heap JS 47,17 → 47,36 MiB, frame mediano 16,7 ms e FPS médio mediano
  60 em ambas. P95 mediano de 16,9 ms em ambas. 1.000 → 1.027 objetos,
  com 18 de 18 efeitos ativos na versão moderna.
- SHA-256 anterior `43f9df38474e35ffb1ff023a58202811824162cc5c1fd424d691bc0e3560652c`.
  Atual `795ed06fa83642480b934f26a69850a441ba5a7a67aa803da47f804163056d13`.
- Validação: 9 testes dirigidos na integração e 5 após o ajuste visual,
  1.267 testes em 114 suítes, gates, build, validador do Pages, auditoria
  de segredos e verificação de whitespace.
- GitHub Pages confirmou `a6ba77e` por [execução manual do workflow
  existente](https://github.com/gguisandim/dsai-ap1-2Drogue/actions/runs/46552021906).
  O SHA-256 do PNG público coincidiu com o da captura final.

### 9.26 Inferno, lava e atmosfera

- [SPEC](../SPEC/2026-11-30-etapa-9-26-inferno.md) · [Antes](evidence/etapa-9-26/antes.png) ·
  [Depois](evidence/etapa-9-26/depois.png).
- Produção +209/−9, saldo acumulado +200 (198.621). Testes +167, saldo
  acumulado +167 (25.182). Dois arquivos novos de produção, um de teste, um
  SVG e duas capturas comparativas; 10 arquivos existentes modificados.
- Dois efeitos ambientais reutilizáveis foram adicionados: bolhas de lava
  amostradas dos tiles de hazard e brasas ascensionais em área declarada.
  Ambos são validados pelo registro visual, usam o orçamento ambiental e não
  alteram o mapa lógico. As animações reutilizam cintilação, oscilação e
  deslocamento vertical sobre os adereços autorais.
- Cinco amostras WebGL em repouso por configuração, 45 intervalos de frame
  por amostra, viewport idêntico. Medianas antes → depois: montagem 18,4 →
  27,1 ms, FPS médio 60,0 → 60,0, frame mediano 16,7 → 16,7 ms, p95
  16,9 → 16,9 ms, heap 44,95 → 46,57 MiB. Pior FPS instantâneo 58,5 → 20,0
  na primeira amostra moderna, outlier de inicialização; as demais ficaram
  entre 58,8 e 59,5. Objetos montados 1.604 → 1.684, efeitos ativos 0 → 36
  de 47, animações ambientais 0 → 8.
  As medições não incluem combate, recursos da GPU ou movimento do jogador.
- SHA-256 da captura anterior:
  `200d5995f5c697c39b4abefdcb76192f5aae9173956c680383c73535e6358993`.
  Captura atual:
  `45c3a49eb0f8291e3c9ca3a896381bf48302fc2982a7e6cc189845a439be7b59`.
- Validação: 4 testes dirigidos, 1.258 testes em 108 suítes, build, gates,
  auditoria de segredos e verificação de whitespace.
  Homologação humana pendente.

### 9.25 Torre do Relógio

- [SPEC](../SPEC/2026-11-30-etapa-9-25-torre-relogio.md) · [Antes](evidence/etapa-9-25/antes.png) ·
  [Depois](evidence/etapa-9-25/depois.png).
- Produção +536/−7, saldo acumulado +529 (198.421). Testes +204, saldo
  acumulado +204 (25.015). Três arquivos novos de produção, um de teste, um
  SVG e duas capturas comparativas; 19 arquivos existentes modificados.
- O contrato declarativo de animação ambiental aceita rotação, oscilação,
  deslocamento vertical e cintilação por adereço, com período, amplitude,
  fase e grupo de sincronização validados pelo registro visual. O controlador
  compartilhado preserva a pose-base, segue o relógio da cena e libera as
  inscrições no encerramento. O World Lab projeta as animações, expõe seus
  parâmetros e marca os adereços animados.
- Cinco amostras WebGL em repouso por configuração, 45 intervalos de frame
  por amostra, viewport idêntico. Medianas antes → depois: montagem 27,2 →
  37,9 ms, FPS médio 60,0 → 60,0, frame mediano 16,7 → 16,7 ms, p95
  16,8 → 16,8 ms, heap 44,23 → 46,17 MiB. Pior FPS instantâneo 58,1 → 52,1.
  Objetos montados 1.000 → 1.059, efeitos ativos 0 → 22 de 27, animações
  ambientais 0 → 10.
  As medições não incluem combate, recursos da GPU ou movimento do jogador.
- SHA-256 da captura anterior:
  `981ed1c892c83599057f4cbf1f09a7ed09a7766ce0e35eb1b824865ac3cca759`.
  Captura atual:
  `94694c3388be51a73798a9f69656d5266ebc6b738e4fef52ee9997e606716491`.
- Validação: 4 testes dirigidos, 1.254 testes em 107 suítes, build, gates,
  auditoria de segredos e verificação de whitespace.
  Homologação humana pendente.

### 9.24 Ruínas do Coliseu

- [SPEC](../SPEC/2026-11-30-etapa-9-24-coliseu.md) · [Antes](evidence/etapa-9-24/antes.png) ·
  [Depois](evidence/etapa-9-24/depois.png).
- Produção +270/−10, saldo acumulado +260 (197.892). Testes +269, saldo
  acumulado +269 (24.811). Quatro arquivos novos de produção, um de teste,
  um SVG e duas capturas comparativas; 12 arquivos existentes modificados.
- A composição reaproveita a validação de adjacência, reservas e orçamento
  ambiental, agora com espaçamento mínimo optativo por região. O áudio
  espacial consome o registro de fontes do `StageVisualRegistry`, o ciclo
  do `SoundManager` e a atualização por quadro da `GameScene`. O inspetor
  e o projetor do World Lab expõem as regiões sonoras.
- Três amostras WebGL em repouso por configuração, 45 intervalos de frame
  por amostra, viewport idêntico. Medianas antes → depois: montagem 32,8 →
  43,3 ms, FPS médio 60,0 → 60,0, frame mediano 16,7 → 16,7 ms, p95
  16,8 → 16,8 ms, heap 44,36 → 45,67 MiB. Pior FPS instantâneo 59,5 → 58,8.
  Objetos montados 1.028 → 1.079, efeitos ativos 0 → 20 de 26.
  As medições não incluem combate, recursos da GPU ou movimento do jogador.
- SHA-256 da captura anterior:
  `2db433a16d6a592b8f60ea71350b7b6aa3d42a6928fa6f8fd28179e3b870a730`.
  Captura atual:
  `a0c11ba975d8dd93957d3e3907e14afa85163d0983e85f20ed8e42092b170eb4`.
- Validação: 5 testes dirigidos, 1.250 testes em 106 suítes, build, gates,
  auditoria de segredos e verificação de whitespace.
  Homologação humana pendente.

### 9.23 Ruas de Vigrid

- [SPEC](../SPEC/2026-11-30-etapa-9-23-ruas-vigrid.md) · [Antes](evidence/etapa-9-23/antes.png) ·
  [Depois](../src/assets/stage-summaries/level-03-vigrid-streets--default.png).
- Produção +186/−9, saldo acumulado +177 (197.632). Testes +37/−3, saldo
  acumulado +34 (24.542). Incluindo a documentação inicial da operação,
  10 arquivos novos e 17 modificados. Assets incluem o SVG autoral e as
  duas capturas comparativas, das quais uma atualiza o seletor.
- A regra de oclusão é consumida pelo renderer, pelo fluxo jogável da
  GameScene e pela prévia com ponteiro do World Lab. A composição reaproveita
  adjacência, reservas, iluminação em gradiente e orçamento ambiental.
- Três amostras WebGL em repouso por configuração, 45 intervalos de frame
  por amostra, viewport idêntico. Medianas antes → depois: montagem 17,0 →
  22,0 ms, FPS médio 56,0 → 56,2, frame mediano 18,0 → 17,9 ms, p95
  18,2 → 18,3 ms, heap 43,52 → 45,30 MiB. O pior FPS instantâneo foi 53,8
  em ambas. Objetos montados 1.000 → 1.048, efeitos ativos 0 → 19 de 24.
  As medições não incluem combate, recursos da GPU ou movimento do jogador.
- SHA-256 da captura anterior:
  `7121bf8a7a224a696d31d7007d53e300ba09ab0651edd9f7ed10409a8a2bd2d7`.
  Captura atual:
  `7f1fd4c771b243effae87d3728cb40b502fb767ffbdf279d513da05b209c89e5`.
- Validação: 53 testes dirigidos, 1.245 testes em 105 suítes, build, gates,
  validador do Pages, auditoria de segredos e verificação de whitespace.
  Homologação humana pendente.
