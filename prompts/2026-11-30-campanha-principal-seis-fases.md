# Registro de prompt: campanha principal reduzida de seis fases

- Schema: `umbra-prompt-record/v1`
- Prompt-ID: `2026-11-30-campanha-principal-seis-fases`
- Data: `desconhecido`
- Agente: `Copilot SDK in VS Code`
- Modelo: `desconhecido`
- Esforço: `desconhecido`
- SPEC: `SPEC/2026-11-30-campanha-principal-seis-fases.md`
- Commit: `pendente`
- Execução: `check:gates, build e Jest completos PASS; homologação da Floresta FAIL; E2E completo da campanha FAIL/não homologado.`

## Arquivos modificados

- `SPEC/README.md`
- `SPEC/2026-11-30-campanha-principal-seis-fases.md`
- `docs/qa/2026-11-30-auditoria-geral-campanhas.md`
- `prompts/2026-11-30-auditoria-geral-campanhas.md`
- `prompts/2026-11-30-campanha-principal-seis-fases.md`
- `src/application/stages/CampaignNavigation.ts`
- `src/application/stages/CampaignRouter.ts`
- `src/application/stages/CampaignRunSaveService.ts`
- `src/application/stages/GameMacroCampaignAdapter.ts`
- `src/application/stages/GameSessionService.ts`
- `src/application/stages/MainCampaign.ts`
- `src/application/stages/index.ts`
- `src/main.ts`
- `src/presentation/assets/bootWorldRootAssets.ts`
- `src/scenes/CampaignCompletionScene.ts`
- `src/scenes/GameModesScene.ts`
- `src/scenes/GameScene.ts`
- `src/scenes/MenuScene.ts`
- `src/stages/chapters/aguas/coracaoCorrompido.ts`
- `src/stages/chapters/aguas/index.ts`
- `src/stages/chapters/flores-veladas/index.ts`
- `src/stages/chapters/flores-veladas/stage-plan.json`
- `src/stages/chapters/flores-veladas/veiledGardensStage.ts`
- `src/stages/chapters/minas-corrompidas/index.ts`
- `src/stages/chapters/minas-corrompidas/minasCorrompidasStage.ts`
- `src/stages/chapters/minas-corrompidas/stage-plan.json`
- `src/stages/contracts/CampaignGraph.ts`
- `src/stages/index.ts`
- `src/stages/runtime/CampaignCompositionService.ts`
- `src/stages/runtime/CampaignGraphValidator.ts`
- `src/tests/branchingCampaignPhaserIntegration.test.ts`
- `src/tests/gameModesMenu.test.ts`
- `src/tests/gameSceneDialogueModal.test.ts`
- `src/tests/macroCampaignPhaserIntegration.test.ts`
- `src/tests/menuNavigation.test.ts`
- `src/tests/minasCorrompidas.test.ts`
- `src/tests/worldRootSanctuary.test.ts`
- `src/tests/mainCampaign.test.ts`

## Prompt efetivamente recebido

```text
# Umbra Trail — Correção pós-QA e integração jogável da campanha de seis fases
Utilize o relatório `docs/qa/2026-11-30-auditoria-geral-campanhas.md` como ponto de partida.

O QA identificou que o jogo inicia, movimenta o personagem e cria um save real, mas a campanha de seis fases ainda não está implementada. Continuar, transições, combate e encerramento também precisam de validação E2E.

## Objetivo
Implementar uma campanha principal reduzida, inteiramente jogável, utilizando os seis capítulos autorais já existentes:

1. Floresta das Raízes.
2. Igapó das Memórias.
3. Coração Corrompido.
4. Jardins das Flores Veladas.
5. Minas Corrompidas.
6. Palácio do Credor.
A campanha deve funcionar pelo menu real, com transições físicas entre fases, persistência e conclusão narrativa.

## Etapa 1 — Correção P1
Investigue os frames ausentes `world_root_ground` 1/2/3.

Verifique carregamento, atlas, frames registrados, renderer e referências do mapa.

Corrija a causa real, sem apenas ocultar os avisos.

Valide a Floresta das Raízes no Phaser e registre o resultado.

## Etapa 2 — Arquitetura da campanha
Leia os contratos atuais, SPECs e mecanismos de roteamento.

Implemente o percurso de seis fases como uma campanha explícita, preservando a campanha clássica e a estrutura macro original.

Não trate regiões planejadas como concluídas.

Não duplique fases ou capítulos.

Respeite os IDs persistentes, o versionamento de saves e as regras de migração existentes.

Documente a decisão de reduzir o caminho obrigatório para seis fases em uma nova SPEC.

## Etapa 3 — Transições
Integre as saídas:

Raízes → Igapó → Coração → Jardins → Minas → Palácio → Conclusão.

As transições devem ocorrer pelo fluxo real de campanha, sem carregar manualmente a próxima fase.

Verifique condições de desbloqueio, estados narrativos, carregamento de assets e persistência entre capítulos.

## Etapa 4 — Save e Continuar
Garanta que:

- Nova Campanha inicia corretamente.
- Continuar restaura a partida ativa.
- Reload não perde o estado.
- HP, mana, recursos e progresso são preservados conforme as regras.
- Saves anteriores continuam válidos ou possuem migração segura.
- Uma campanha concluída não é retomada indevidamente.
- Repetir ações não duplica recompensas ou transições.

## Etapa 5 — Encerramento
Após derrotar o Credor:

- Registrar vitória e conclusão persistente.
- Apresentar o epílogo correspondente.
- Exibir uma tela de conclusão.
- Encaminhar para `CreditsScene`.
- Retornar corretamente ao menu.
Reutilize a infraestrutura existente de narrativa, conclusão e créditos.

Não crie outro motor de campanha.

## Etapa 6 — Homologação E2E real
Execute a campanha no Phaser utilizando o menu real.

Comprove cada uma das cinco transições entre fases e a conclusão final.

Não use teletransporte, alteração artificial de HP, injeção de flags ou chamadas manuais de conclusão para declarar PASS.

Teste também:

- Nova Campanha.
- Continuar.
- Reload.
- Combate.
- Missões.
- Saídas.
- Persistência.
- Epílogo.
- Créditos.
Capture evidências das transições e do encerramento.

Se alguma etapa não puder ser executada, registre FAIL ou UNKNOWN e explique o motivo.

## Validação
Execute os testes pertinentes, build, gates, verificações de integridade e `git diff --check`.

Não desabilite testes existentes.

## Entrega
Apresente:

- Alterações arquiteturais.
- Grafo final da campanha.
- Transições implementadas.
- Modificações no save.
- Correção de `world_root_ground`.
- Resultados dos testes.
- Evidências E2E.
- Falhas e limitações restantes.
Não execute commit, push, reset ou clean.

**Critério de conclusão:** o jogador deve conseguir iniciar uma campanha nova, percorrer as seis fases, derrotar o Credor e assistir aos créditos sem intervenção de desenvolvimento.

Não considerar a campanha homologada somente porque os testes unitários, o build ou uma transição isolada passaram.
```

## Observações factuais

- Sessão bruta: `desconhecido`
- Metadados adicionais: `desconhecido`
- Política de commit: `pendente` antes da consolidação; o gate deriva o
  commit que adicionou este arquivo sem exigir que o registro seja reescrito.

## Validações executadas

- Homologação Phaser da Floresta (`npm run chapter -- homologate --stage stage.raiz-do-mundo.santuario --json`): **FAIL** — segunda onda ativa, missão incompleta e saída não acionada; relatório e capturas em `.tmp/evidence-914/`.
- Testes dirigidos após corrigir expectativas/fixtures: **PASS**, 3 suítes e 30 testes.
- `npm run check:gates`: **PASS**; o gate encontrou e, após reparo dos delimitadores, aceitou o registro v1 anterior.
- `npm run build`: **PASS**, com avisos existentes de bundle grande e depreciação da API CJS do Vite.
- `npm test -- --runInBand`: **PASS**, 104 suítes e 1243 testes; uma execução anterior encontrou 3 suítes/4 expectativas desatualizadas, corrigidas e validadas.
- `git diff --check`: **PASS** antes da última atualização documental; repetir após o registro final.
- E2E pelo menu: início/Continuar e atlas verificados; sem missão completa, transições físicas ou encerramento. Campanha permanece **não homologada**.
