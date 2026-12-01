# Registro da correção dos adversários do Vestíbulo

- Schema: `umbra-prompt-record/v1`
- Prompt-ID: `2026-11-30-etapa-9-21-1-adversarios-vestibulo`
- Data: `2026-11-30`
- Agente: `OpenAI Codex`
- Modelo: `desconhecido`
- Esforço: `desconhecido`
- SPEC: `SPEC/2026-11-27-etapa-9-21-vestibulo.md`
- Commit: `pendente`
- Execução: `20 testes dirigidos e 1.238 testes em 103 suítes aprovados; build, gates, validate:pages, auditoria de segredos e git diff --check aprovados; duas evidências inspecionadas em Phaser WebGL; assets e PNG do seletor idênticos aos de 2ff04a7`

## Arquivos modificados

- `AGENTS.md`
- `SPEC/2026-11-27-etapa-9-21-vestibulo.md`
- `prompts/85-etapa-9-21-1-adversarios-vestibulo.md`
- `docs/diario-de-desenvolvimento.md`
- `docs/evidence/etapa-9-21-1/affinity-reprovado.png`
- `docs/evidence/etapa-9-21-1/affinity-restaurado.png`
- `src/stages/compatibility/VestibulePresentation.ts`
- `src/tests/vestibuleEnvironment.test.ts`

## Prompt efetivamente recebido

```text
# Etapa 9.21.1 — Restauração dos adversários originais do Vestíbulo

A modernização ambiental do Vestíbulo foi aprovada, mas a alteração visual dos adversários foi reprovada.

## Correção

- Compare a implementação anterior à Etapa 9.21 com o commit `2ff04a7`.
- Identifique os sprites e as animações originais dos adversários do Vestíbulo, especialmente o monstro vermelho.
- Restaure exatamente sua apresentação visual original.
- Preserve sprites, animações, cores, proporções e escala originais.
- Preserve atributos, hitboxes, comportamento e mecânicas.
- Não crie novas versões ou variações dos adversários.
- Não modifique o cenário modernizado.
- Não altere a imagem de resumo do seletor.
- Não reverta integralmente a Etapa 9.21.

## Diretriz permanente

Registre no `AGENTS.md` que todas as próximas modernizações artísticas de fases devem preservar integralmente os adversários existentes.



A modernização deverá concentrar-se nos cenários, arquitetura, iluminação, atmosfera, elementos ambientais e sistemas reutilizáveis.



Qualquer alteração visual ou comportamental dos adversários dependerá de autorização humana explícita.

## Validação e publicação

- Trabalhe diretamente na main, sincronizada com origin/main.
- Preserve as contribuições de Guilherme.
- Atualize a SPEC, o registro de prompt e o diário.
- Registre a reprovação parcial e a correção solicitada.
- Execute testes direcionados, suíte completa, build, gates, auditoria de segredos e git diff --check.
- Faça commit com os trailers obrigatórios e push diretamente para origin/main.
- Verifique o deploy no GitHub Pages.
- Apresente evidências visuais da restauração.

Não avance para a Etapa 9.22.
```

## Observações factuais

- Sessão bruta: `desconhecido`
- Metadados adicionais: `desconhecido`
