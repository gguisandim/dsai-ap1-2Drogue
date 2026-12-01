# Registro de prompt: Identificação do build publicado no Pages

- Schema: `umbra-prompt-record/v1`
- Prompt-ID: `2026-12-01-pages-build-identification`
- Data: `2026-12-01`
- Agente: `Copilot SDK no VS Code`
- Modelo: `desconhecido`
- Esforço: `desconhecido`
- SPEC: `SPEC/2026-12-01-pages-build-identification.md`
- Commit: `pendente`
- Execução: `pendente`

## Arquivos modificados

- `.github/workflows/publicar-pages.yml`
- `README.md`
- `SPEC/README.md`
- `SPEC/2026-12-01-pages-build-identification.md`
- `src/scenes/MenuScene.ts`
- `src/tests/githubPagesDeploy.test.ts`
- `src/vite-env.d.ts`
- `vite.config.ts`
- `prompts/103-pages-build-identification.md`

## Prompt efetivamente recebido

```text
Investigue e corrija a divergência entre o Umbra Trail local e a versão publicada no GitHub Pages.

Repositório: `gguisandim/dsai-ap1-2Drogue`.

O ambiente local (`localhost:5173`) apresenta corretamente as novas criaturas regionais, mas a versão publicada no GitHub Pages ainda apresenta os monstros antigos.

O commit `c082b7b` já integra as criaturas e a campanha principal na main remota.

- Identifique o commit efetivamente publicado no Pages.
- Verifique o workflow de deploy e seus gatilhos automáticos.
- Execute e compare `npm run dev` com `npm run build` e `npm run preview`.
- Audite o carregamento dos sprites regionais, caminhos dos assets, base path do Vite, animações e fallbacks.
- Verifique `bootCreatureAssets.ts`, `creatureAssetCatalog.ts` e `BootScene.ts`.
- Investigue diferenças entre ambientes DEV e PROD e problemas de cache.
- Valide visualmente as seis criaturas regionais na versão de produção.
- Garanta o deploy automático após pushes na main.
- Adicione uma identificação discreta do hash do build para facilitar futuras verificações.
- Execute os gates, build e testes automatizados.
- Documente a causa real, faça commit e push com os trailers Agent e Spec.
- Confirme o funcionamento na URL pública após o deploy.
Não altere a identidade visual, as mecânicas, as fases ou a campanha. Não faça alterações especulativas antes de identificar a causa.
```

## Observações factuais

- Sessão bruta: `desconhecido`
- Metadados adicionais: `desconhecido`
- Commit do registro: preencher somente após o commit; `pendente` é válido antes dele.
- Execução dirigida: 2 suítes e 9 testes passaram; `npm run check:gates`
  passou.
- Fechamento: `npm run check:gates`, `npm run build`, `npm test -- --runInBand`
  (118 suítes, 1.288 testes) e `git diff --check` passaram. O build emitiu o
  aviso existente de chunk maior que 500 kB.
- `npm run validate:pages` passou: 101 arquivos, 100 assets e 98 URLs
  verificados.
- DEV serviu na raiz; preview usou `/dsai-ap1-2Drogue/`. Ambos mostraram o
  identificador de build e carregaram os seis PNGs regionais.
- Na URL pública, os seis PNGs responderam e foram inspecionados visualmente
  em 512×342; um encontro também foi iniciado no build publicado.
- Deploy da implementação deste registro e confirmação do evento `push`:
  pendentes até o envio da implementação.
