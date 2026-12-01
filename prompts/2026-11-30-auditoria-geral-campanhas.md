- Schema: umbra-prompt-record/v1
- Prompt-ID: 2026-11-30-auditoria-geral-campanhas
- Data: 2026-11-30
- Agente: Copilot CLI
- Modelo: desconhecido
- Esforço: desconhecido
- SPEC: desconhecido
- Commit: pendente
- Execução: check:gates PASS; build PASS; Jest 103/103 PASS, 1239/1239 PASS; auditoria Playwright parcial

## Arquivos modificados

- docs/qa/2026-11-30-auditoria-geral-campanhas.md
- prompts/2026-11-30-auditoria-geral-campanhas.md

## Prompt efetivamente recebido

```text
# Umbra Trail — Auditoria geral de QA e testes E2E das campanhas
Atue como um **QA Engineer Sênior especializado em jogos Phaser, testes E2E, Playwright, integração e regressão**.

Repositório: `gguisandim/dsai-ap1-2Drogue`.

## Objetivo
Realize uma auditoria funcional completa do Umbra Trail, priorizando verificar se **as campanhas realmente funcionam do início ao fim**.

Não quero apenas executar a suíte de testes existente. Quero identificar bugs reais, problemas de integração, inconsistências de campanha, saves corrompidos, falhas de transição e funcionalidades que aparecem na interface, mas não funcionam.

Teste a aplicação real no navegador sempre que possível.

Não presuma que alguma funcionalidade está concluída apenas porque a documentação ou um teste unitário afirma isso.

## 1. Auditoria inicial
Antes de editar qualquer coisa:

1. Execute `git status` e preserve o worktree.
2. Leia `AGENTS.md`, README, SPECs atuais e documentação de campanhas.
3. Inspecione `package.json` e os scripts de testes disponíveis.
4. Identifique os serviços reais de campanha, incluindo `GameSessionService`, `CampaignRouter`, `CampaignMacroRouteBinder`, `CampaignRunSaveService`, `StageLoader`, `CampaignChapterCatalog` e os componentes equivalentes presentes no código atual.
5. Inspecione o menu, seleção de classes, seleção de fases, `GameScene`, `CreditsScene` e demais cenas relevantes.
6. Identifique os modos de jogo disponíveis e suas condições de habilitação.
7. Identifique exatamente quais fases são carregáveis, quais são elegíveis para campanhas e quais estão limitadas ao modo individual.
**Entregue um inventário factual antes dos testes E2E.**

Classifique os recursos como IMPLEMENTADO, PARCIAL, PLANEJADO, INDISPONÍVEL ou QUEBRADO.

## 2. PRIORIDADE P0 — Campanhas
Esta é a parte mais importante da auditoria.

### A. Campanha Clássica
Teste pelo fluxo real da interface:

- Abrir o jogo.
- Entrar no menu.
- Criar uma nova campanha.
- Selecionar uma das quatro classes.
- Carregar a primeira fase.
- Movimentar o personagem.
- Conversar com NPCs.
- Cumprir objetivos.
- Concluir encontros.
- Desbloquear saídas.
- Acionar saídas físicas.
- Carregar as próximas fases.
- Verificar que o personagem mantém sua identidade e recursos.
- Continuar até o encerramento efetivamente disponível.
Verifique a sequência real declarada pelo código. Não assuma que a campanha clássica continua com nove ocorrências se isso tiver sido alterado recentemente.

Em cada transição, confira:

- ID da fase de origem.
- Saída utilizada.
- ID da fase de destino.
- Estado anterior e posterior da campanha.
- Flags e missões relevantes.
- HP, mana, XP, inventário e recursos persistidos quando aplicável.
- Ausência de dados indevidamente herdados da fase anterior.
- Ausência de carregamento duplicado.
- Ausência de tela preta, travamento ou retorno inesperado ao menu.

### B. Campanha principal reduzida — 6 fases
Verifique se a seguinte sequência já foi implementada como campanha jogável:

1. Floresta das Raízes.
2. Igapó das Memórias.
3. Coração Corrompido.
4. Jardins das Flores Veladas.
5. Minas Corrompidas.
6. Palácio do Credor.
Essa é a progressão desejada do projeto, mas não deve ser presumida como implementada.

Confirme:

- Se existe um grafo real para as seis fases.
- Se as seis fases estão conectadas.
- Se os requisitos de desbloqueio são satisfatíveis.
- Se os capítulos marcados como `individual-only` já foram integrados à campanha.
- Se o jogador pode percorrer a sequência sem comandos de desenvolvimento.
- Se Minas concede ou prepara corretamente o marco necessário ao Palácio.
- Se o Palácio pode terminar a campanha.
- Se o epílogo, a conclusão persistente e os créditos estão conectados.
Se esse percurso ainda não estiver implementado, registre **NÃO IMPLEMENTADO**, explique os bloqueios e indique os arquivos e contratos envolvidos.

Não simule a existência dessa campanha para obter PASS.

Não modifique a progressão canônica nesta auditoria.

### C. Campanha Aleatória e Personalizada
Verifique:

- Se os modos estão disponíveis no menu.
- Se o catálogo contém fases elegíveis suficientes.
- Se a geração de grafos funciona.
- Se seeds produzem resultados determinísticos quando esperado.
- Se a escolha de fases funciona.
- Se as fases geradas são transitáveis e possuem saídas válidas.
- Se existe persistência e continuação.
- Se a interface informa corretamente os requisitos de desbloqueio.
Caso os modos estejam intencionalmente desabilitados por falta de conteúdo, confirme que a interface apresenta esse estado corretamente, sem permitir iniciar uma campanha inválida.

## 3. PRIORIDADE P0 — Save, continuar e recuperação
Execute cenários reais de persistência.

Cenário | Resultado esperado

Iniciar campanha nova | Estado inicial válido

Sair no meio de uma fase | Progresso preservado conforme regras

Recarregar o navegador | Campanha recuperável

Selecionar Continuar | Fase e personagem corretos

Salvar após concluir missão | Flags e recompensas preservadas

Morrer durante combate | Recuperação conforme regras existentes

Iniciar nova campanha com save existente | Confirmação e substituição segura

Clicar repetidamente em Continuar | Nenhuma inicialização duplicada

Tentar continuar campanha concluída | Comportamento correto e informado

Save inválido ou incompatível | Falha controlada, sem travamento

Save de revisão anterior | Migração ou rejeição segura
Inspecione especialmente os mecanismos de versionamento, migração e operações idempotentes.

Não use saves artificiais como substitutos de um fluxo E2E real. Fixtures são permitidas em testes unitários separados.

## 4. PRIORIDADE P1 — QA funcional do jogo
Teste os principais sistemas:

**Classes jogáveis**

- Cavaleiro.
- Maga.
- Arqueiro.
- Ladino.
Verifique seleção, criação, sprites, animações, movimento, ataque, habilidades, dano, morte e recursos.

**Combate**

- Ataques corpo a corpo.
- Ataques à distância.
- Esquiva.
- Habilidades especiais.
- Invocações.
- Ondas de inimigos.
- Minibosses.
- Chefes.
- Recompensas.
- Condições reais de vitória.
**Narrativa**

- Interações com NPCs.
- Diálogos.
- Missões obrigatórias e opcionais.
- Flags.
- Recompensas idempotentes.
- Desbloqueio de saídas.
- Condições impossíveis de satisfazer.
**Interface**

- Menu principal.
- Nova campanha.
- Continuar.
- Seleção de fases.
- Seleção de classes.
- Configurações.
- Áudio.
- Pausa.
- Créditos.
- Retorno ao menu.
Teste também carregamentos repetidos e navegação rápida entre telas.

## 5. PRIORIDADE P1 — Todas as fases autorais
Valide individualmente:

- Floresta das Raízes.
- Igapó das Memórias.
- Coração Corrompido.
- Jardins das Flores Veladas.
- Minas Corrompidas.
- Palácio do Credor.
Para cada fase, verifique:

1. Carregamento.
2. Spawn.
3. Câmera.
4. Limites do mapa.
5. Colisões.
6. Caminho até NPCs.
7. Missões.
8. Combate.
9. Saída.
10. Conclusão individual.
Teste também as variantes visuais quando disponíveis:

- Jardins Natural e Corrompida.
- Minas Abandonada e Corrompida.
- Palácio Decadência e Corrompido.
- Demais variantes registradas.
Confirme que o carregamento de uma variante não altera indevidamente mapa lógico, missão, colisões ou persistência.

Investigue o problema anteriormente relatado de corrida entre registro de saída e transição para `MenuScene` nas Minas. Verifique se continua ocorrendo no código atual.

## 6. PRIORIDADE P1 — QA visual e assets
Realize uma inspeção visual básica em Phaser.

Verifique:

- Sprites ausentes.
- Texturas quebradas.
- Animações não registradas.
- PNGs com bordas indevidas.
- SVGs fora de escala.
- Falhas de profundidade.
- Elementos desenhados sobre personagens incorretamente.
- HUD cortado.
- Textos ilegíveis.
- Problemas na câmera.
- Quedas perceptíveis de desempenho.
- Erros WebGL.
Dê atenção especial às mudanças recentes na composição visual de Minas Corrompidas e ao redesign das quatro classes.

Não transforme esta auditoria em uma nova etapa de direção de arte.

## 7. Testes reais no navegador
Utilize Playwright com Chromium ou Edge, conforme as ferramentas disponíveis.

Priorize testes por meio da interface real:

- Cliques no menu.
- Seleção de classe.
- Entrada na campanha.
- Controles de movimento.
- Interações.
- Combate.
- Transições.
- Persistência.
- Conclusão.
Pode usar hooks de observabilidade existentes para inspecionar estado, mas não para falsificar resultados.

**É proibido declarar um teste E2E como PASS se a vitória foi obtida mediante alteração artificial de HP, flags, posição do personagem, carregamento direto da fase de destino ou chamada manual de **`stage.complete`**.**

Essas técnicas, quando necessárias em testes de integração, devem ser classificadas separadamente.

Capture logs, erros de console, exceções e problemas de carregamento.

Se a execução gráfica real não for possível, informe exatamente o impedimento e classifique essa validação como UNKNOWN.

## 8. Repetibilidade
Execute os fluxos críticos em condições controladas.

Quando um teste falhar de maneira intermitente:

- Preserve a seed, quando aplicável.
- Registre os passos.
- Repita pelo menos três vezes, quando viável.
- Diferencie bug de gameplay, problema de automação e falha de infraestrutura.
- Não aumente timeouts indefinidamente para mascarar defeitos.
Não confunda passar uma vez com estabilidade comprovada.

## 9. Validações automatizadas
Localize e execute os comandos reais disponíveis no `package.json`.

Inclua, quando existentes:

- 
pm run check:gates`
- 
pm run build`
- 
pm test -- --runInBand`
- Validação de capítulos.
- Validação de planos.
- Playtests estáticos.
- Homologação Phaser individual.
- Homologação de campanha.
- Auditoria de referências e assets.
- `git diff --check`.
Em Windows, utilize 
pm.cmd` caso o PowerShell bloqueie 
pm.ps1`.

Não invente comandos.

Não desabilite testes para obter aprovação.

## 10. Evidências e relatório de bugs
Produza um relatório em:

`docs/qa/2026-11-30-auditoria-geral-campanhas.md`

Guarde capturas, logs extensos e arquivos temporários em `.tmp/qa-campaigns/`.

Estruture os defeitos identificados com:

- Identificador.
- Severidade P0, P1, P2 ou P3.
- Área afetada.
- Passos para reproduzir.
- Resultado esperado.
- Resultado observado.
- Evidência.
- Arquivo ou componente suspeito.
- Hipótese de causa, quando fundamentada.
- Recomendação de correção.
Se houver testes automatizados novos úteis e reutilizáveis, implemente-os sem alterar indevidamente o comportamento do jogo.

## 11. Relatório executivo obrigatório
Ao final, apresente uma matriz:

Área | Estado | Evidência | Bloqueios

Campanha Clássica | PASS/FAIL/UNKNOWN | ... | ...

Campanha de 6 fases | PASS/FAIL/NÃO IMPLEMENTADO | ... | ...

Campanha Aleatória | ... | ... | ...

Campanha Personalizada | ... | ... | ...

Nova campanha | ... | ... | ...

Continuar campanha | ... | ... | ...

Persistência | ... | ... | ...

Transições | ... | ... | ...

Combate | ... | ... | ...

Fases individuais | ... | ... | ...

Epílogo e créditos | ... | ... | ...
Diferencie:

- **PASS:** comportamento comprovadamente correto.
- **FAIL:** comportamento executado e incorreto.
- **UNKNOWN:** não foi possível comprovar.
- **NÃO IMPLEMENTADO:** funcionalidade desejada ainda inexistente.
- **NÃO APLICÁVEL:** cenário fora do escopo funcional.
Não marque toda uma campanha como PASS porque apenas seu carregamento ou uma transição funcionou.

## 12. Escopo e segurança
Esta etapa é prioritariamente de **auditoria e testes**.

Pode corrigir problemas nos próprios testes, scripts de QA ou observabilidade quando necessário.

Não implemente novas campanhas, não altere o grafo de progressão nem refatore sistemas centrais sem uma tarefa específica de correção.

Não faça commit, push, reset ou clean.

Preserve alterações locais existentes.

## Critério final de sucesso
Quero saber, com evidências:

1. **Consigo começar uma campanha e realmente jogar?**
2. **Consigo passar de uma fase para outra sem bugs?**
3. **Consigo fechar o jogo e continuar depois?**
4. **Consigo terminar a campanha disponível atualmente?**
5. **A campanha reduzida de seis fases já está funcionando?**
6. **Os modos Aleatório e Personalizado funcionam ou estão corretamente indisponíveis?**
7. **Quais problemas impedem o Umbra Trail de ser considerado jogável do início ao fim?**
Priorize a resposta dessas perguntas sobre testes cosméticos.

**Não encerre após inspecionar os contratos ou executar Jest. Execute os fluxos reais, registre evidências e apresente os defeitos encontrados.**
```

## Observações factuais

- Sessão bruta: desconhecido
- Metadados adicionais: desconhecido
- Política de commit: 
enhum commit criado
