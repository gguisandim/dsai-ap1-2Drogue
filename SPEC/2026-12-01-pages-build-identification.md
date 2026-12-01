# Identificação e rastreabilidade do build publicado no Pages *(2026-12-01)*

## Contexto e diagnóstico

O commit `c082b7b8834a2b389d6e7a0d12227ce9c929208b` integra as seis criaturas
regionais e a campanha principal. O histórico do workflow mostra o deploy desse
commit pela execução manual `46662573023`, concluída com sucesso; a consulta
por execuções `push` na `main` não encontrou registros. A última execução
automática confirmada não deve ser inferida apenas pela presença do gatilho no
YAML.

Após o deploy manual, a URL pública serviu o bundle de produção e os seis PNGs
regionais, todos sob `/dsai-ap1-2Drogue/assets/`. O `Cache-Control` do HTML
retornado pelo Pages é `max-age=600`, portanto uma sessão que já tenha recebido
um `index.html` anterior pode continuar usando esse HTML por até dez minutos.
Os caminhos, dimensões, animações e fallback legado do carregador de criaturas
estão corretos; não se altera `bootCreatureAssets.ts`, `creatureAssetCatalog.ts`
nem `BootScene.ts`.

O problema observado é a falta de evidência visível e verificável da revisão
servida, somada ao intervalo entre o merge e a publicação manual e ao cache do
HTML. O build deve expor discretamente o SHA curto de origem, e o workflow deve
fornecer o SHA imutável do commit que está compilando. A configuração existente
de `push` na `main` e `workflow_dispatch` permanece e será validada também na
publicação resultante do push desta entrega.

## Decisões e limites

- O SHA exibido é obtido de `GITHUB_SHA` no Actions e, localmente, do `HEAD` do
  Git; a apresentação pública usa os primeiros sete caracteres.
- O SHA é exibido discretamente no menu, sem mudar a identidade visual,
  mecânicas, fases, campanha ou conteúdo dos assets.
- `vite dev` preserva a base `/`; build e preview usam
  `/dsai-ap1-2Drogue/`.
- O cache HTTP do GitHub Pages não é substituído por cache-busting especulativo;
  o identificador permite constatar se a sessão ainda está em uma revisão
  anterior.
- As criaturas regionais, suas animações e os sprites legados permanecem
  inalterados.

## Critérios observáveis

1. DEV, build e preview continuam carregando o jogo; o build e preview resolvem
   recursos sob o base path do repositório, e DEV continua na raiz.
2. O build inclui o SHA curto do commit; o workflow passa `github.sha` ao passo
   de build; o menu mostra o identificador de forma discreta.
3. Um push normal para `main` inicia o workflow de Pages, passa gates, testes,
   build e validação de assets, e publica somente o artefato aprovado.
4. A página pública e o bundle do deploy final correspondem ao SHA publicado;
   os seis PNGs regionais respondem com sucesso no mesmo base path.
5. Floresta, Igapó e Coração Corrompido preservam suas duas criaturas e as
   animações `walk`, `attack` e `hurt`; as fases legadas continuam usando os
   sprites compatíveis existentes.
6. Nenhuma mecânica, fase, campanha ou asset é alterado por esta manutenção.

## Testes e validação

- testes dirigidos do contrato de deploy e do catálogo de criaturas;
- comparação visual de `npm run dev`, `npm run build` + `npm run preview` e
  GitHub Pages;
- inspeção de SHA, URLs e respostas dos seis assets na publicação;
- `npm run check:gates`;
- `npm run build`;
- `npm test -- --runInBand`;
- `npm run validate:pages` e `git diff --check`;
- confirmação de execução do workflow com evento `push` após o envio à `main`.
