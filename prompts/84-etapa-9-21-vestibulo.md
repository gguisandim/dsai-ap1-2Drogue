# Registro de prompt da Etapa 9.21

- Schema: `umbra-prompt-record/v1`
- Prompt-ID: `2026-11-27-etapa-9-21-vestibulo`
- Data: `2026-11-27`
- Agente: `OpenAI Codex`
- Modelo: `desconhecido`
- Esforço: `desconhecido`
- SPEC: `SPEC/2026-11-27-etapa-9-21-vestibulo.md`
- Commit: `pendente`
- Execução: `23 testes dirigidos e 1.238 testes em 103 suítes aprovados; gates, build, validate:pages, auditoria de segredos e git diff --check aprovados; captura e inspeção WebGL antes e depois a 460 × 250; montagem de 46,3 para 53,1 ms e heap JS de 43,09 para 44,15 MiB em amostras únicas`

## Arquivos modificados

- `SPEC/2026-11-27-etapa-9-21-vestibulo.md`
- `SPEC/README.md`
- `prompts/84-etapa-9-21-vestibulo.md`
- `docs/diario-de-desenvolvimento.md`
- `docs/evidence/etapa-9-21/antes.png`
- `scripts/capture-stage-summaries.cjs`
- `src/assets/stage-summaries/level-01-vestibule--default.png`
- `src/assets/vestibule/cathedral.svg`
- `src/data/LevelData.ts`
- `src/data/VestibuleEnvironment.ts`
- `src/data/composeEnvironmentalDecorations.ts`
- `src/devtools/stage-summary-capture/StageSummaryCaptureScene.ts`
- `src/scenes/BootScene.ts`
- `src/stages/compatibility/LegacyPunyAppearance.ts`
- `src/stages/compatibility/LegacyStageAdapter.ts`
- `src/stages/compatibility/PassagePresentation.ts`
- `src/stages/compatibility/VestibulePresentation.ts`
- `src/tests/passageEnvironment.test.ts`
- `src/tests/vestibuleEnvironment.test.ts`

## Prompt efetivamente recebido

```text
# Files pasted by the user:

## "# Etapa 9.21 — Modernização artística do Vestíbulo e expansão da arquitetura am…": C:\Users\jonna\.codex/attachments/71c3e7ec-aeeb-441d-b54c-3dcabba18602/Texto colado.txt

Pasted text contains the user's request.

## My request:
```

## Conteúdo integral do anexo

```text
# Etapa 9.21 — Modernização artística do Vestíbulo e expansão da arquitetura ambiental

## 1. Contexto

A Etapa 9.20 — A Passagem Esquecida foi concluída, integrada à main e publicada no GitHub Pages.

Agora iniciaremos a modernização da próxima fase na ordem do catálogo Selecionar Fase:

- Identificador: `level_01_vestibule`
- Nome: Vestíbulo.

Utilize como referência de qualidade artística as fases modernizadas anteriormente, especialmente A Passagem Esquecida.

## 2. Preparação

- Leia `AGENTS.md` e as SPECs anteriores.
- Verifique o histórico Git e sincronize a main com origin/main.
- Trabalhe diretamente na main, conforme o fluxo adotado nas etapas anteriores.
- Analise a implementação atual do Vestíbulo.
- Identifique os componentes ambientais reutilizáveis da Etapa 9.20.
- Preserve as contribuições de Guilherme e as implementações já integradas.

Crie a SPEC da Etapa 9.21 antes de implementar.

## 3. Modernização artística do cenário

Desenvolva uma identidade visual própria para o Vestíbulo.

Analise a temática e a narrativa existentes antes de definir a direção artística.

Explore, quando coerente com a identidade da fase:

- Arquitetura e estruturas próprias do ambiente.
- Pisos e paredes em pixel art detalhado.
- Colunas, arcos e elementos estruturais.
- Ruínas, inscrições e ornamentos.
- Elementos decorativos distribuídos pelo mapa.
- Iluminação localizada.
- Partículas e efeitos ambientais.
- Variações de profundidade e composição.
- Elementos narrativos incorporados ao cenário.

O resultado deve ser um ambiente próprio e jogável, não uma imagem panorâmica sobreposta ao mapa.

Garanta continuidade visual entre entrada, interior e saída.

## 4. Adversários — preservação obrigatória da identidade artística

Este requisito é prioritário.

Mantenha o padrão artístico dos adversários estabelecido nas fases modernizadas.

- Utilize como referência as spritesheets Puny já aprovadas.
- Preserve proporções, escala, perspectiva e estilo pixel art.
- Mantenha consistência nas animações de movimentação, ataque, dano e morte.
- Respeite a linguagem visual já estabelecida para os inimigos.
- Desenvolva variações temáticas apenas quando necessário e compatíveis com esse padrão.
- Não introduza personagens com estilos gráficos incompatíveis.
- Não substitua spritesheets aprovadas por imagens estáticas.
- Preserve hitboxes, atributos e comportamento existente, salvo necessidade justificada.

Não modifique globalmente os adversários das outras fases.

## 5. Evolução da arquitetura ambiental

Reutilize e amplie os componentes desenvolvidos na Etapa 9.20.

Investigue oportunidades de implementar:

- Composição ambiental por regiões.
- Distribuição determinística de elementos.
- Variações de iluminação e paletas.
- Elementos ambientais animados.
- Interações entre elementos ambientais e o cenário.
- Configurações declarativas reutilizáveis.
- Ferramentas de inspeção no World Lab.

Não duplique funcionalidades existentes.

Cada novo componente deve ter utilização real no Vestíbulo e potencial concreto de reutilização nas próximas fases.

## 6. Crescimento funcional do projeto

Quero ampliar significativamente a base de código, mas sem produzir código morto.

Priorize:
- Novos sistemas efetivamente utilizados.
- Componentes reutilizáveis.
- Melhorias arquiteturais.
- Testes unitários e de integração.
- Ferramentas de desenvolvimento.
- Validações automatizadas.

Registre métricas antes e depois:

- LOC de produção.
- LOC de testes.
- Arquivos criados e modificados.
- Componentes reutilizáveis.
- Funcionalidades efetivamente implementadas.
- Desempenho de renderização e memória.

Não estabeleça metas artificiais de linhas de código.

## 7. Imagem de resumo

Utilize o pipeline da Etapa 9.19 para atualizar a captura do Vestíbulo.

A imagem deverá:
- Representar o cenário real renderizado pelo Phaser.
- Não conter personagens, adversários ou HUD.
- Manter o enquadramento de 460 × 250.
- Ser fiel à versão jogável atualizada.

Não altere as imagens de outras fases sem necessidade.

## 8. Restrições

- Modernize somente o Vestíbulo.
- Preserve as demais fases.
- Preserve as mecânicas, colisões e progressão.
- Preserve a identidade artística dos adversários.
- Preserve as Etapas 9.18, 9.19 e 9.20.
- Preserve o GitHub Pages.
- Não faça refatorações sem justificativa.
- Não crie funcionalidades desconectadas do jogo.

## 9. Rastreabilidade

Crie:
- SPEC da Etapa 9.21.
- Registro de prompt.
- Atualização do diário.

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

Registre os valores reais da sessão.

Separe commits documentais e de implementação, utilizando os trailers obrigatórios.

## 10. Validação e publicação

Execute:
- Testes direcionados.
- Suíte completa.
- `npm run build`.
- `npm run check:gates`.
- `git diff --check`.
- Auditoria de segredos.
- Verificação de desempenho.
- Homologação visual local.

Apresente evidências antes e depois.

Após aprovação das validações automatizadas, faça os commits e push diretamente para origin/main, conforme o fluxo definido para este projeto.

Verifique o deploy do GitHub Pages e confirme qual commit está publicado.

Não declare homologação visual humana aprovada sem minha autorização.
```
