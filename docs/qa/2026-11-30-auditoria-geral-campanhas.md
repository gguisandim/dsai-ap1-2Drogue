# Auditoria geral de QA e testes E2E das campanhas

Data: 2026-11-30

## Escopo executado

- Worktree preservado: a branch iniciou sem alterações locais.
- Inspecao de `AGENTS.md`, SPEC vigente, README, pacote, serviços de sessão,
  catálogo, menu e cenas.
- Execução local com Vite em `http://127.0.0.1:5173/`.
- Interação real em Chromium com o canvas do Phaser.
- `npm run check:gates`
- `npm run build`
- `npm test -- --runInBand`
- `git diff --check`
- Inspeção do catálogo real por `StageRegistry` e `StageCatalogService`.

## Resultado executivo

| Área | Estado | Evidência | Bloqueios |
|---|---|---|---|
| Campanha Clássica | PARTIAL/UNKNOWN | O NOVO JOGO criou save macro real e carregou Floresta das Raízes no Phaser; movimento foi observado. | Não foi comprovada a missão completa, NPC, saída física, transição e encerramento. |
| Campanha de 6 fases | NÃO IMPLEMENTADO | A etapa principal não contém os seis capítulos no grafo único. O catálogo mantém Jardins, Minas e Palácio separados ou individual-only. | Não existe nó macro completo Flores -> Minas -> Palácio com saídas satisfatíveis. |
| Campanha Aleatória | NÃO IMPLEMENTADO | Catálogo real tem menos das nove fases requeridas; o modo aparece como indisponível no contrato. | 5 candidatas entre elegíveis/reservadas; faltam 4 posições. |
| Campanha Personalizada | NÃO IMPLEMENTADO | Contrato e UI existem, mas não há nove fases elegíveis no catálogo real. | Seleção automática fica invalida no conteúdo de produção. |
| Nova campanha | PASS | Clique real iniciou Floresta das Raízes e criou `umbra-trail-run-v1`. | Nenhum. |
| Continuar campanha | UNKNOWN | A chave clássica persistiu após fechar/recarregar o navegador. | O teste de clique e recuperação completa de `CONTINUAR` não foi concluído. |
| Persistência | PARTIAL | Save clássico foi criado e permaneceu no `localStorage` após reload. | Não foi comprovado mid-phase, conclusão, migração incompatível e morte por E2E. |
| Transições | UNKNOWN | O grafo macro contém entrada Raiz -> Igapó -> Coração e depois fases legadas. | O acionamento físico e repetição real até Coração não foram concluídos. |
| Combate | UNKNOWN | O canvas exibiu combate e classe; a suíte testa sistemas headless. | Ataques, dano, habilidades e morte não foram homologados por fluxo completo. |
| Fases individuais | PARTIAL | Catálogo real possui 19 entradas carregáveis; seis autorais estão registradas. | O carregamento real individual não foi exercitado para todas as seis. |
| Epílogo e créditos | NÃO IMPLEMENTADO | Palácio existe como fase individual, sem binding de região macro. | Sem grafo até Palácio e sem epílogo persistente conectado à campanha reduzida. |

## Inventário factual

### IMPLEMENTADO

- Menu principal, NOVO JOGO, MODOS DE JOGO, fases individuais e seleção.
- Campanha clássica encaminhada por `GameSessionService` para `GameScene`.
- Save clássico `umbra-trail-run-v1` e save composto separado.
- Floresta das Raízes, Igapó das Memórias e Coração Corrompido registrados.
- Catálogo de 19 fases legadas/autoriais carregáveis.
- Grafo clássico real com nove nós preservado no save.
- Serviços de composição, router, binding físico, save composto e recuperação.
- UI informa indisponibilidade aleatória/ramificada/personalizada quando o
  catálogo não satisfaz o conteúdo.

### PARCIAL

- Campanha clássica inicia e persiste, mas o percurso completo não foi
  homologado no navegador nesta execução.
- Fases individuais estão disponíveis, porém ainda não foi realizado o
  carregamento real completo de todas as variantes.
- Persistência foi criada e sobrevivera ao reload; cenários de migração,
  save inválido e run concluída têm cobertura headless.

### NÃO IMPLEMENTADO

- Os Jardins, Minas e Palácio não estão conectados à progressão clássica da
  sequência reduzida desejada.
- Minas e Palácio têm `participation: individual-only`.
- Jardins têm participação reservada como legado, sem ligação de saída para
  Minas.
- Não existe um grafo explícito e jogável das seis fases solicitadas.
- Aleatório e Personalizado não podem iniciar com conteúdo real.

## Evidências de execução

- Captura inicial: `.tmp/qa-campaigns/after-enter-new-game.png`
- Movimento na fase: `.tmp/qa-campaigns/classic-playing-correct.png`
- Menu de modos: `.tmp/qa-campaigns/game-modes-real.png`
- Reload: `.tmp/qa-campaigns/after-reload-wait.png`
- Warnings do console: texturas `world_root_ground` frames 1/2/3 inexistentes.

O navegador mostrou a fase no canvas, o personagem, HUD e movimento. O save
clássico foi confirmado no `localStorage` com estado ativo, o nó atual
`stage.raiz-do-mundo.santuario` e nenhuma transição confirmada.

## Defeitos

### QA-001 - P1 - Asset de tiles da Floresta das Raízes

- Área: assets/renderer da primeira fase.
- Reproducao: iniciar NOVO JOGO e carregar `stage.raiz-do-mundo.santuario`.
- Resultado esperado: todos os tiles declarados possuem frames válidos.
- Resultado observado: o console registrou repetidamente
  `Texture "world_root_ground" has no frame "1"`, `"2"` e `"3"`.
- Evidencia: saída do console capturada no navegador.
- Arquivos suspeitos: `src/presentation/` e
  `src/stages/chapters/raiz-do-mundo/worldRootSanctuary.ts`.
- Hipotese: atlas/spritesheet da textura foi carregado sem os frames indexados
  usados pelo mapa lógico.
- Recomendacao: alinhar a geração da textura ao índice dos frames ou registrar
  frames/atlas antes da criação dos tiles.

### QA-002 - P0 - Campanha reduzida de seis fases não existe

- Área: grafo macro e binding de capítulos.
- Resultado observado: Raiz, Igapó e Coração estão conectados no grafo clássico;
  Flores usa binding regional; Minas e Palácio permanecem individual-only e
  não têm binding para o macro.
- Evidencia: `CampaignChapterCatalog.ts`, módulos de capítulo e save real.
- Arquivos suspeitos:
  - `src/stages/chapters/flores-veladas/index.ts`
  - `src/stages/chapters/minas-corrompidas/index.ts`
  - `src/stages/chapters/palacio-do-credor/index.ts`
  - `src/stages/chapters/CampaignChapterCatalog.ts`
- Bloqueio: não pode ser fixado em QA; requer SPEC própria de integração.

### QA-003 - P0 - Aleatório e Personalizado indisponíveis no conteúdo real

- Área: composição de campanhas.
- Resultado observado: o catálogo real contém 5 candidatas elegíveis ou
  reservadas, contra 9 necessárias. O modo deve permanecer desabilitado.
- Evidencia: inspeção real do catálogo e contrato `GameSessionService`.
- Resultado esperado: UI desabilita sem iniciar e mostra diagnóstico.
- Resultado observado neste build: conforme contrato, o modo não tem conteúdo
  suficiente. Esta execução não tomou captura legível do painel para declarar
  mais que correspondência estrutural.
- Recomendaçao: manter indisponibilidade explícita até nove entradas
  campaign-eligible e três marcos serem registrados.

## Resposta às perguntas finais

1. Consigo começar uma campanha e realmente jogar? **PARCIAL/SIM no início**:
   NOVO JOGO iniciou Floresta das Raízes e o movimento foi observado.
2. Consigo passar de uma fase para outra sem bugs? **UNKNOWN** nesta execução;
   há cobertura headless da transição macro/composta, mas não percorreu-se o
   fluxo físico completo no navegador.
3. Consigo fechar o jogo e continuar depois? **PARTIAL**: o save foi criado e
   permaneceu após reload, mas CONTINUAR não foi comprovado completo.
4. Consigo terminar a campanha disponível atualmente? **UNKNOWN**;
   não foi realizado até o encerramento.
5. A campanha reduzida de seis fases já está funcionando? **NÃO IMPLEMENTADO**.
6. Aleatório e Personalizado funcionam ou estão corretamente indisponíveis?
   **CORRETAMENTE INDISPONÍVEIS por conteúdo insuficiente**.
7. Problemas que impedem jogabilidade de início a fim: falta da integração das
   seis fases, ausência de homologação física completa no navegador e warnings
   de frames de tile.

## Validações

- `npm run check:gates`: PASS.
- `npm run build`: PASS, com warnings de tamanho de bundle.
- `npm test -- --runInBand`: PASS, 103 suítes e 1239 testes.
- `git diff --check`: PASS.

Nenhuma alteração de gameplay ou progressão foi feita nesta auditoria.

## Revalidação pós-QA: campanha principal de seis fases

### Evidência real no Phaser

- Pelo menu real, `MODOS DE JOGO → CAMPANHA PRINCIPAL` iniciou uma run nova no
  Santuário da Floresta das Raízes. Depois de reload, `CONTINUAR` restaurou a
  mesma fase e ocorrência da campanha principal.
- O estado ativo em `umbra-trail-main-campaign-v1` manteve HP, mana e halos
  entre reload e retomada. O save clássico `umbra-trail-run-v1` permaneceu
  presente e byte-a-byte inalterado durante o início da campanha principal.
- No Phaser, `world_root_ground` registrou os frames `0`, `1`, `2` e `3`. O
  console observado durante início e retomada não reportou warnings ou erros
  desse atlas.
- O guia de controles abriu no primeiro acesso e foi fechado por clique real;
  física, simulação e input do jogador foram liberados.
- O jogo foi continuado pelo menu real e carregou novamente o Santuário. A
  missão ainda estava ativa; esta retomada não chegou ao Guardião nem concluiu
  o combate.
- Captura persistida da Floresta após reload/Continuar:
  `.tmp/qa-campaigns/main-campaign-root-reloaded.png`.

### Homologação Phaser da Floresta

`npm run chapter -- homologate --stage stage.raiz-do-mundo.santuario --json`
executou a fase em Phaser, mas **retornou FAIL**. Relatório:
`.tmp/evidence-914/stage.raiz-do-mundo.santuario-homologation.json`.

- Carregamento, caminho até o NPC, diálogo, dano de combate e caminho até a
  saída foram observados. O relatório marcou `runtime.encounter.completed`
  como PASS, mas a captura `03-combat.png` mostra `0 restantes (onda 1/2)`;
  `05-exit.png` mostra dois inimigos ativos na onda 2/2. Portanto, essa
  verificação não comprova a conclusão do encontro completo.
- O snapshot final manteve a missão `mission.raiz-do-mundo.ouvir-raizes` ativa:
  `ouvir-guardiao=1`, `acalmar-raizes=0`. A flag
  `flag.raiz-do-mundo.passagem-das-aguas-aberta` permaneceu falsa.
- A saída condicional não apareceu desbloqueada (`UNKNOWN`) e não acionou a
  conclusão (`FAIL`). A saída foi alcançada fisicamente, mas não houve
  transição de campanha.
- O `PASS` emitido pelo check `runtime.encounter.completed` é falso positivo
  nesta execução: a captura mostra a primeira onda vazia, e a captura da saída
  mostra dois inimigos ativos na segunda onda. A automação encerrou o combate
  antes da condição de encontro completo; esse defeito do homologador permanece
  sem correção.
- Capturas do relatório: `.tmp/evidence-914/01-loaded.png`,
  `.tmp/evidence-914/02-npc-dialogue.png`,
  `.tmp/evidence-914/03-combat.png` e `.tmp/evidence-914/05-exit.png`.

### Estado de homologação

| Cenário | Estado | Evidência / limite |
|---|---|---|
| Nova campanha pelo menu | PASS | Campanha Principal abriu a run autoral no Phaser. |
| Continuar após reload | PASS | Mesmo nó/fase e snapshot de recursos foram restaurados. |
| Save clássico preservado | PASS | Chave existente continuou inalterada ao iniciar a run principal. |
| Frames de `world_root_ground` | PASS | Textura Phaser expõe `0`–`3`; sem warnings observados. |
| Combate pelo menu | PARTIAL | Input real observado; a run não concluiu o encontro. |
| Encontro completo na homologação de fase | FAIL | O snapshot da missão e as capturas mostram a onda 2 ainda ativa. |
| Missão da Floresta pelo menu | UNKNOWN | A retomada manual não chegou ao Guardião. |
| Missão/saída na homologação de fase | FAIL | Missão ativa, flag falsa, saída sem desbloqueio e sem conclusão. |
| Percurso E2E das seis fases pelo menu | FAIL | A primeira fase não foi concluída e nenhuma transição da campanha foi comprovada. |
| Raízes → Igapó pelo menu | UNKNOWN | A saída física não foi atravessada na run de campanha. |
| Igapó → Coração | UNKNOWN | Saída física não foi atravessada em jogo. |
| Coração → Jardins | UNKNOWN | Saída física não foi atravessada em jogo. |
| Jardins → Minas | UNKNOWN | Saída física não foi atravessada em jogo. |
| Minas → Palácio | UNKNOWN | Saída física não foi atravessada em jogo. |
| Credor, epílogo, conclusão, créditos e retorno ao menu | UNKNOWN | A fase final não foi alcançada no Phaser. |

Os testes headless de grafo/router não substituem as transições físicas: algumas
fixtures liberam acessos diretamente e não contam como homologação E2E.
Portanto, a campanha completa permanece **não homologada**. Não foram usados
teleporte, alteração artificial de HP, injeção de flags nem chamadas manuais de
conclusão para produzir esses resultados.

### Validações após a implementação

- Testes dirigidos de campanha, router, menu, assets e integrações Phaser:
  PASS na execução anterior; os três arquivos afetados pelas falhas da suíte
  completa também passaram após ajustar expectativas/fixtures.
- `npm run check:gates`: PASS.
- `npm run build`: PASS (inclui `typecheck`; permanecem avisos de bundle grande
  e depreciação da API CJS do Vite).
- `npm test -- --runInBand`: PASS, 104 suítes e 1243 testes.
- `git diff --check`: PASS.
