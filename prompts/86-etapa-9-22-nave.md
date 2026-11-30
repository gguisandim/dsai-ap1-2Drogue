# Registro de prompt da Etapa 9.22

- Schema: `umbra-prompt-record/v1`
- Prompt-ID: `2026-11-30-etapa-9-22-nave`
- Data: `2026-11-30`
- Agente: `OpenAI Codex`
- Modelo: `desconhecido`
- Esforço: `desconhecido`
- SPEC: `SPEC/2026-11-30-etapa-9-22-nave-iluminacao.md`
- Commit: `pendente`
- Execução: `33 testes dirigidos e 1.243 testes em 104 suítes aprovados; build, gates, validate:pages, auditoria de segredos e git diff --check aprovados; nove amostras WebGL em três configurações e captura final da Nave a 460 × 250`

## Arquivos modificados

- `SPEC/2026-11-30-etapa-9-22-nave-iluminacao.md`
- `SPEC/README.md`
- `prompts/86-etapa-9-22-nave.md`
- `docs/diario-de-desenvolvimento.md`
- `docs/evidence/etapa-9-22/antes.png`
- `scripts/capture-stage-summaries.cjs`
- `src/assets/nave/marble.svg`
- `src/assets/stage-summaries/level-02-nave--default.png`
- `src/data/LevelData.ts`
- `src/data/NaveEnvironment.ts`
- `src/devtools/stage-summary-capture/StageSummaryCaptureScene.ts`
- `src/devtools/world-lab/WorldLabProjector.ts`
- `src/devtools/world-lab/contracts.ts`
- `src/devtools/world-lab/ui/StageInspectorView.ts`
- `src/presentation/stages/AmbientEffects.ts`
- `src/presentation/stages/StageMapRenderer.ts`
- `src/scenes/BootScene.ts`
- `src/stages/compatibility/LegacyStageAdapter.ts`
- `src/stages/compatibility/NavePresentation.ts`
- `src/stages/contracts/StagePresentation.ts`
- `src/stages/runtime/StageVisualRegistry.ts`
- `src/tests/naveEnvironment.test.ts`
- `src/tests/passageEnvironment.test.ts`
- `src/tests/vestibuleEnvironment.test.ts`
- `src/tests/worldLabUi.test.ts`

## Prompt efetivamente recebido

```text
# Files pasted by the user:

## "# Etapa 9.22 — Modernização artística da Nave e sistema de iluminação ambiental…": C:\Users\jonna\.codex/attachments/d4f30e36-96c3-4f9b-89e0-773b2481866b/Texto colado.txt

Pasted text contains the user's request.

## My request:
```

## Conteúdo integral do anexo

```text
# Etapa 9.22 — Modernização artística da Nave e sistema de iluminação ambiental

## 1. Preparação

- Leia o `AGENTS.md` e as SPECs das Etapas 9.20, 9.21 e 9.21.1.
- Sincronize a main local com origin/main por fast-forward.
- Trabalhe diretamente na main.
- Confirme que `level_02_nave` é a próxima fase na ordem do seletor.
- Analise sua implementação atual e os componentes ambientais reutilizáveis.
- Preserve as contribuições de Guilherme.
- Crie a SPEC da Etapa 9.22 antes da implementação.

## 2. Modernização artística da Nave

Desenvolva uma identidade visual própria, respeitando a temática original da fase e o padrão de qualidade das fases anteriormente modernizadas.

Explore elementos como:

- Arquitetura monumental.
- Colunas, arcos e estruturas ornamentais.
- Pisos detalhados em pixel art.
- Paredes deterioradas e ruínas.
- Elementos decorativos específicos da Nave.
- Iluminação localizada e sombras.
- Partículas ambientais.
- Variações de profundidade e composição.
- Continuidade visual entre entrada, interior e saída.

Não utilize panoramas ilustrativos para simular o cenário jogável.

Evite simplesmente reproduzir a composição do Vestíbulo com outras texturas.

## 3. Preservação integral dos adversários

Requisito obrigatório estabelecido na Etapa 9.21.1.

- Preserve exatamente os adversários existentes na Nave.
- Preserve o Affinity vermelho e sua spritesheet original `enemy_melee_anim`, quando presente.
- Não substitua os adversários por spritesheets Puny.
- Não modifique cores, sprites, animações, proporções ou escala.
- Não altere atributos, hitboxes, comportamento ou inteligência artificial.
- Não crie novas variações de adversários.

Compare a configuração dos adversários antes e depois da implementação para garantir que permaneçam inalterados.

## 4. Sistema reutilizável de iluminação e atmosfera

Analise os sistemas existentes antes de desenvolver novos componentes.

Implemente ou amplie um sistema ambiental que contemple:

- Fontes de iluminação configuráveis.
- Intensidade, cor, alcance e atenuação luminosa.
- Iluminação estática e animada.
- Oscilação de luminárias e tochas.
- Perfis atmosféricos por região.
- Partículas ambientais configuráveis.
- Transições graduais de atmosfera.
- Controle de profundidade das camadas.
- Gerenciamento do ciclo de vida dos efeitos.
- Limites de efeitos simultâneos.
- Otimização de recursos fora da área visível da câmera.

Todos os componentes desenvolvidos devem possuir utilização concreta na Nave.

Preserve a compatibilidade com as fases anteriores, sem alterar sua apresentação atual.

## 5. Expansão do World Lab

Integre os novos componentes às ferramentas existentes do World Lab.

Permita, quando tecnicamente adequado:

- Inspecionar fontes de iluminação.
- Visualizar regiões atmosféricas.
- Ajustar intensidade e alcance dos efeitos.
- Ativar e desativar camadas ambientais.
- Inspecionar partículas e elementos decorativos.
- Monitorar a quantidade de efeitos ativos.
- Comparar configurações de qualidade gráfica.

Não desenvolva ferramentas sem integração funcional.

## 6. Monitoramento de desempenho

Desenvolva ou amplie um mecanismo reutilizável de avaliação de desempenho das fases.

Considere:

- Tempo de montagem do cenário.
- FPS médio e mínimo.
- Distribuição dos tempos de frame.
- Quantidade de objetos renderizados.
- Quantidade de partículas e efeitos ativos.
- Heap JavaScript, quando disponível.
- Comparação entre diferentes configurações ambientais.

Utilize múltiplas amostras em condições equivalentes antes e depois da modernização.

Não invente métricas indisponíveis.

## 7. Crescimento funcional da base de código

Priorize uma expansão substancial da arquitetura do jogo, com componentes efetivamente utilizados.

Não introduza código morto, duplicações artificiais, abstrações sem consumidores ou funcionalidades desconectadas.

Registre:

- LOC de produção antes e depois.
- LOC de testes antes e depois.
- Arquivos criados e modificados.
- Componentes reutilizáveis implementados.
- Funcionalidades efetivamente integradas.
- Resultados das medições de desempenho.

Não estabeleça metas artificiais de LOC.

## 8. Imagem de resumo

Regenere a captura da Nave utilizando o pipeline da Etapa 9.19.

- Utilize o cenário real renderizado pelo Phaser.
- Preserve a resolução de 460 × 250.
- Não exiba personagens, adversários ou HUD.
- Não altere as capturas das demais fases sem necessidade.

## 9. Restrições

- Modernize exclusivamente a Nave.
- Preserve integralmente os adversários existentes.
- Preserve as demais fases.
- Preserve o mapa lógico, colisões, combate e progressão.
- Preserve a configuração do GitHub Pages.
- Reutilize os componentes das etapas anteriores.
- Não duplique sistemas existentes.

## 10. Rastreabilidade

Crie a SPEC, o registro de prompt e a atualização do diário.

Utilize o padrão obrigatório:

- Schema:
- Prompt-ID:
- Data:
- Agente:
- Modelo:
- Esforço:
- SPEC:
- Commit:
- Execução:

Registre somente informações verificadas.

Separe os commits documentais dos commits de implementação e utilize os trailers obrigatórios.

## 11. Validação e publicação

- Execute testes direcionados.
- Desenvolva testes para os novos sistemas ambientais.
- Verifique a preservação dos adversários originais.
- Execute a suíte completa.
- Execute `npm run build`.
- Execute `npm run check:gates`.
- Execute `git diff --check`.
- Realize a auditoria de segredos.
- Apresente evidências visuais antes e depois.
- Apresente as métricas de desempenho e crescimento do código.

Após aprovação das validações automatizadas, faça commit e push diretamente para origin/main.

Não crie branch ou PR.

Verifique o deploy automático. Caso não seja disparado, execute manualmente o workflow existente, sem modificar sua configuração.

Confirme o commit efetivamente publicado no GitHub Pages.

Não declare homologação visual humana aprovada sem minha autorização.
```
