# Registro de prompt: auditoria e identidade visual de criaturas

- Schema: `umbra-prompt-record/v1`
- Prompt-ID: `2026-11-28-auditoria-identidade-visual-criaturas`
- Data: `2026-11-28`
- Agente: `Codex`
- Modelo: `desconhecido`
- Esforço: `desconhecido`
- SPEC: `SPEC/2026-11-28-identidade-visual-criaturas-etapa-1.md`
- Commit: `pendente`
- Execução: `gates, build, Pages e 102 suítes/1233 testes aprovados; homologação visual executada nas três regiões`

## Arquivos modificados

- `SPEC/README.md`
- `SPEC/2026-11-28-identidade-visual-criaturas-etapa-1.md`
- `docs/audits/creature-visual-audit-2026-11-28.md`
- `docs/evidence/criaturas-2026-11-28/README.md`
- `docs/evidence/criaturas-2026-11-28/comparacao-sprites.png`
- `docs/evidence/criaturas-2026-11-28/floresta-antes.png`
- `docs/evidence/criaturas-2026-11-28/floresta-depois.png`
- `docs/evidence/criaturas-2026-11-28/igapo-depois.png`
- `docs/evidence/criaturas-2026-11-28/coracao-depois.png`
- `prompts/79-auditoria-identidade-visual-criaturas.md`
- `src/assets/creatures/README.md`
- `src/assets/creatures/floresta/raiz-cipo.png`
- `src/assets/creatures/floresta/raiz-broto.png`
- `src/assets/creatures/igapo/igapo-afogado.png`
- `src/assets/creatures/igapo/igapo-lanternario.png`
- `src/assets/creatures/coracao/coracao-estilhado.png`
- `src/assets/creatures/coracao/coracao-oraculo.png`
- `src/devtools/world-lab/WorldLabProjector.ts`
- `src/presentation/assets/bootCreatureAssets.ts`
- `src/presentation/assets/creatureAssetCatalog.ts`
- `src/scenes/BootScene.ts`
- `src/stages/chapters/aguas/igapoVisuals.ts`
- `src/stages/chapters/raiz-do-mundo/visuals.ts`
- `src/tests/creatureAssets.test.ts`
- `src/tests/stageEntityPresentation.test.ts`
- `src/tests/worldLabPoi.test.ts`
- `src/tests/worldLabPresentation.test.ts`

## Prompt efetivamente recebido

```text
Analise o projeto **Umbra Trail** e realize uma auditoria técnica e visual do sistema de monstros, inimigos e chefes.



**Objetivo:** melhorar significativamente a identidade visual das criaturas, tornando-as mais originais, expressivas e coerentes com o universo do jogo, sem alterar as mecânicas existentes.

### 1. Mapeamento do projeto

Antes de implementar:

- Identifique todos os monstros, spritesheets, animações, texturas e arquivos relacionados.
- Mapeie como os inimigos são instanciados na `GameScene`, no sistema de combate e nas fases.
- Analise os arquétipos existentes, suas diferenças visuais e comportamentais.
- Verifique dimensões, escalas, direções, hitboxes, animações e possíveis placeholders.
- Identifique quais sprites podem ser reaproveitados e quais precisam ser redesenhados.

### 2. Direção artística

Estabeleça uma identidade visual consistente com o pixel art do Umbra Trail, preservando a legibilidade durante o combate.



Considere as características de cada região:

- **Floresta das Raízes:** criaturas de troncos, raízes, cipós, musgos e seiva. Formas orgânicas e assimétricas.
- **Igapó das Memórias:** criaturas aquáticas, madeira encharcada, algas e elementos submersos. Movimentos fluidos e aparência melancólica.
- **Coração Corrompido:** criaturas deformadas, raízes fragmentadas e núcleos de corrupção. Aparência instável e ameaçadora.

Diferencie visualmente inimigos comuns, à distância, minibosses e chefes por silhueta, proporções, cores e animações.



Evite sprites genéricos, alterações puramente cosméticas por filtros e efeitos visuais excessivos.

### 3. Implementação

Após a auditoria, implemente uma primeira etapa de melhorias visuais:

1. Priorize os monstros comuns das três regiões jogáveis.
2. Melhore sprites e animações de idle, movimento, ataque, dano e morte, conforme os estados realmente suportados pelo jogo.
3. Melhore a legibilidade dos ataques e o feedback visual de combate.
4. Organize os recursos visuais para facilitar a criação de novas criaturas.
5. Preserve compatibilidade com o catálogo de mobs, Phaser, World Lab e campanhas existentes.

Se identificar acoplamento desnecessário entre aparência e comportamento, proponha uma separação mínima e segura, sem refatoração extensa.

### 4. Restrições

- Não altere IA, dano, atributos, colisões, progressão ou mecânicas de combate.
- Não altere mapas, missões, diálogos ou estrutura das campanhas.
- Preserve os sprites originais como referência ou backup.
- Não substitua sprites funcionais por placeholders.
- Não adicione dependências desnecessárias.
- Respeite as licenças e a procedência dos assets.
- Mantenha a estética pixel art, com renderização pixel-perfect.
- Documente as decisões seguindo o padrão de SPECs e rastreabilidade já existente no repositório.

### 5. Validação

Execute os testes automatizados, build, verificações arquiteturais e, quando possível, testes visuais no Phaser e World Lab.



Verifique especialmente:

- Animações e enquadramento dos sprites.
- Proporções entre personagens e monstros.
- Compatibilidade com as hitboxes existentes.
- Desempenho durante encontros com vários inimigos.
- Integridade dos assets e carregamento no GitHub Pages.

### 6. Entrega

Apresente:

- Inventário dos monstros encontrados.
- Problemas visuais identificados.
- Melhorias implementadas, com arquivos modificados.
- Comparação visual antes/depois, utilizando capturas reais quando possível.
- Resultados dos testes.
- Melhorias recomendadas para uma segunda etapa.

**Importante:** trabalhe sobre a versão atual do repositório. Não presuma que a arquitetura ainda é igual às versões anteriores. Priorize mudanças visuais efetivas e verificáveis, não apenas documentação.



Não faça commit ou push automaticamente. Ao finalizar, apresente um resumo e sugira uma mensagem de commit.
```

## Observações factuais

- Sessão bruta: `desconhecido`
- Metadados adicionais: `desconhecido`
- Política de commit: use `pendente` antes da consolidação; o gate deriva o
  commit que adicionou este arquivo sem exigir que o registro seja reescrito.
