# Registro de prompt: Integração de origin/main em criaturas regionais

- Schema: `umbra-prompt-record/v1`
- Prompt-ID: `2026-12-01-integracao-origin-main-criaturas-regionais`
- Data: `2026-12-01`
- Agente: `Copilot SDK in VS Code`
- Modelo: `desconhecido`
- Esforço: `desconhecido`
- SPEC: `SPEC/2026-11-30-etapa-9-34-interface-catalogo.md`
- Commit: `pendente`
- Execução: `check:gates PASS; build/typecheck PASS; Jest 118/118 suítes e 1287/1287 testes PASS; git diff --check PASS; E2E real da campanha permanece não homologado.`

## Arquivos modificados

- `SPEC/README.md`
- `src/scenes/GameScene.ts`
- `src/tests/gameSceneDialogueModal.test.ts`
- `prompts/103-integracao-origin-main-criaturas-regionais.md`

## Prompt efetivamente recebido

```text
# Umbra Trail — Sincronização Git e resolução completa de conflitos
Repositório: `gguisandim/dsai-ap1-2Drogue`

## Objetivo
Sincronize minha branch `feat/criaturas-regionais` com a versão mais recente de `origin/main`, resolvendo todas as diferenças e conflitos de forma segura.

Minha tentativa de executar `git push origin main` foi rejeitada com `fetch first`, indicando que a branch remota contém commits ausentes da minha `main` local.

Atualmente, minhas alterações foram desenvolvidas na branch `feat/criaturas-regionais`, incluindo a integração da campanha principal de seis fases.

Quero preservar integralmente meu trabalho e incorporar as mudanças dos colaboradores, principalmente as alterações do Jonas.

**Não escolha automaticamente entre a versão local e a remota. Analise as diferenças e integre as funcionalidades de ambos os lados.**

## 1. Diagnóstico inicial
Execute:

- `git status -sb`
- `git branch -vv`
- `git remote -v`
- `git fetch origin --prune`
- `git log --graph --oneline --decorate --all -30`
- `git log --oneline origin/main..feat/criaturas-regionais`
- `git log --oneline feat/criaturas-regionais..origin/main`
Identifique:

- Branch atual.
- Commits locais e remotos.
- Alterações não commitadas.
- Commits que ainda precisam ser integrados.
- Commits dos colaboradores.
- Arquivos modificados nos dois lados.
- Histórico divergente ou linear.
Não presuma que a `main` local esteja atualizada.

## 2. Proteção obrigatória
Antes de executar qualquer merge:

1. Verifique se o último commit da campanha de seis fases foi efetivamente criado.
2. Preserve todas as alterações não commitadas e arquivos não rastreados.
3. Crie uma branch de segurança apontando para o HEAD atual.
4. Identifique commits locais que não podem ser perdidos.
5. Confirme que existe um ponto seguro para recuperação.
Não execute:

- `git reset --hard`
- `git clean`
- `git push --force`
- `git checkout --ours` indiscriminadamente
- `git checkout --theirs` indiscriminadamente
- Rebase destrutivo ou descarte de commits
Se o worktree estiver sujo, proteja as alterações antes de iniciar a integração.

## 3. Integração das branches
Priorize uma integração convencional:

`feat/criaturas-regionais` ← `origin/main`

Use merge para preservar o histórico existente, salvo se houver uma razão técnica concreta para outro procedimento.

Se já estiver tudo sincronizado, não crie merge desnecessário.

Se houver conflitos:

1. Abra cada arquivo afetado.
2. Compare a implementação local e a remota.
3. Identifique o propósito de cada alteração.
4. Preserve funcionalidades complementares.
5. Resolva incompatibilidades respeitando contratos, testes e arquitetura atuais.
6. Verifique imports, exports, registros, tipos e referências.
7. Não aceite uma resolução que apenas compile, mas remova comportamento funcional.

## 4. Áreas críticas
Preste atenção especialmente a:

- `AGENTS.md`
- `src/application/stages/`
- `src/stages/contracts/`
- `src/stages/runtime/`
- `src/stages/chapters/`
- `src/narrative/`
- `src/scenes/`
- `src/presentation/`
- `src/tests/`
- `SPEC/`
- `docs/`
- `prompts/`
Preserve:

**Campanha principal de seis fases**

- Floresta das Raízes.
- Igapó das Memórias.
- Coração Corrompido.
- Jardins das Flores Veladas.
- Minas Corrompidas.
- Palácio do Credor.
- Grafo, persistência e cenas de conclusão recentemente implementados.
**Criaturas regionais**

- Sprites autorais.
- Registros de assets.
- Criaturas das Raízes, Igapó e Coração.
- Animações e integração ao Phaser.
**Trabalhos dos colaboradores**

- Modernização de menu.
- Campanhas e continuação.
- Melhorias de interface.
- Correções de bugs.
- Testes e documentação.
Não duplicar `StageRegistry`, catálogos, campanhas, IDs, assets ou sistemas de progressão.

Não alterar a semântica de saves existentes sem testes e justificativa.

## 5. Testes após a integração
Execute:

- `git diff --check`
- `npm.cmd run check:gates`
- `npm.cmd run build`
- `npm.cmd test -- --runInBand`
Verifique também os testes dirigidos de campanhas e criaturas regionais.

Confirme que:

- As seis fases continuam disponíveis.
- A campanha principal continua registrada.
- Saves e menu permanecem compatíveis.
- Os registros de criaturas não foram perdidos.
- Nenhum módulo ficou duplicado.
- Nenhum marcador de conflito permanece.
**A campanha de seis fases ainda não foi homologada integralmente em E2E. Não transforme essa pendência em PASS apenas porque os testes automatizados passaram.**

## 6. Finalização
Após resolver os conflitos e passar nas validações:

1. Finalize o merge local, caso necessário.
2. Verifique o histórico resultante.
3. Confirme que a branch contém tanto os commits locais quanto os commits atuais de `origin/main`.
4. Mantenha a integração na branch `feat/criaturas-regionais`.
**Não execute push automaticamente.**

Não faça merge da branch na `main` local nem na remota nesta etapa. Isso será feito depois da revisão.

## 7. Relatório obrigatório
Apresente:

- Branch inicial e final.
- Hashes antes e depois.
- Commits incorporados.
- Alterações relevantes dos colaboradores.
- Arquivos que apresentaram conflitos.
- Resolução aplicada em cada conflito.
- Arquivos modificados por ajustes complementares.
- Testes executados.
- Pendências funcionais.
- Estado final de `git status -sb`.
- Quantidade de commits à frente/atrás de `origin/main`.
Informe também se a branch está pronta para abrir um pull request para a `main`.

## Critério de sucesso
A branch `feat/criaturas-regionais` deve conter todas as alterações atuais da `origin/main` e preservar os commits locais da campanha de seis fases, criaturas regionais e demais funcionalidades.

Não pode haver conflitos pendentes, perda de código, alterações descartadas ou testes de regressão quebrados.

**Não executar push, reset destrutivo ou clean.**
```

## Observações factuais

- Sessão bruta: `desconhecido`
- Metadados adicionais: `desconhecido`
- Política de commit: o merge será consolidado localmente; nenhum push será executado.
