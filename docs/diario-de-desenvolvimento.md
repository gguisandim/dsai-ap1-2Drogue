# Diário de desenvolvimento

## 2026-11-30 — Retomada da Etapa 9.34, interface responsiva e catálogo

- Retomada na `main` preservando alterações locais válidas. A interrupção
  ocorreu durante a compilação, quando o catálogo novo lia `encounter` como
  obrigatório; o encounter opcional agora é tratado corretamente.
- O layout compartilhado mede pilhas e fileiras de ações. Tutorial, diálogo,
  HUD, loja, catálogo e Forja foram ajustados; abas e submenus usam o fundo
  florestal comum. O catálogo inclui NPCs de fases carregáveis, encontros
  únicos nomeados e os personagens e armas já registrados, sem variantes
  visuais genéricas duplicadas.
- O tutorial apresenta COMEÇAR, testado por teclado e toque. A checagem real
  no Chromium cobre seis viewports, abas/paginação, diálogo de fase
  e loja, além dos modos e criação de personagem. As capturas comparativas
  estão em
  [etapa-9-34](screenshots/evidence/etapa-9-34).
- O conteúdo dos adversários e as regras de combate foram preservados.
  Os gates e o build (com typecheck) passaram; a suíte completa aprovou 1.279
  testes em 116 suítes. O Pages validou 95 arquivos, 94 assets e 92 URLs; a
  auditoria de segredos e `git diff --check` também passaram. Jest registrou
  aviso de encerramento forçado de um worker, apesar do código de saída 0. Não
  há script de lint configurado. O commit `5c0c706` foi enviado à `main`;
  o [workflow 15](https://github.com/gguisandim/dsai-ap1-2Drogue/actions/runs/46565796974)
  passou nos dois jobs. A [página publicada](https://gguisandim.github.io/dsai-ap1-2Drogue/)
  e seu bundle responderam HTTP 200. Veja o
  [checkpoint](modernizacao-catalogo.md).

## 2026-11-30 — Etapa 9.33, consolidação do catálogo

- O seletor usa as capturas finais da Torre do Relógio e do Inferno.
  A regressão carrega as 19 fases e as oito variantes, valida os 27
  PNG e verifica o gameplay e os sprites das dez fases contra a base.
  O [checkpoint](modernizacao-catalogo.md) reúne as evidências,
  a contagem de código e os limites das medições visuais.

## 2026-11-30 — Etapa 9.32, Santuário Proibido

- A câmara da chave recebe inscrições em bronze, alvenaria com relevo e
  luz localizada. O ajuste visual reforça o contraste entre piso e parede.
  A porta de retorno, a chave, os encontros e a emboscada foram preservados.

## 2026-11-30 — Etapa 9.31, Galeria Sombria

- Ardósia violeta, arcos e lanternas frias delimitam as câmaras.
  A névoa segue o corredor com iluminação em gradiente. O seletor e
  a travessia direta preservam a amboscada e as duas portas. O
  [relatório](modernizacao-catalogo.md) reúne capturas e amostras.

## 2026-11-30 — Etapa 9.30, Átrio dos Ecos

- Pedra verde, bronze e placas memoriais marcam a primeira câmara. O
  adaptador resolve as mesmas texturas e efeitos no seletor e na travessia
  direta, preservando as portas, adversários e itens. O pacote e o
  compositor ficam disponíveis para Galeria e Santuário.

## 2026-11-30 — Etapa 9.29, Torre de Ithavoll

- Piso e alvenaria dourados, feixes pulsantes, estrelas e selo animado
  organizam a composição da sala. A definição legada de gameplay
  permanece integral. A captura e as amostras estão vinculadas no
  [checkpoint](modernizacao-catalogo.md).

## 2026-11-30 — Etapa 9.28, Travessia do Limbo

- Mármore lascado e balizas ciano marcam as pontes. O vazio ganhou textura
  própria. A evolução do relógio ambiental anima relógios, detritos e
  portais e mantém a leitura dos perigos. Os adversários seguem o registro
  legado. O [relatório consolidado](modernizacao-catalogo.md) registra as
  capturas e as amostras.

## 2026-11-30 — Retomada da Etapa 9.27, Cripta das Bruxas

- O OpenCode deixou a SPEC, o ajuste de viewport e a implementação local
  de cinco conjuntos decorativos. O Codex preservou os arquivos e concluiu
  as capturas, a inspeção visual e a validação da retomada.
- O teste de integração confirma os adversários legados e a preservação do
  mapa, ondas e itens. A imagem final não apresenta as faixas retangulares
  que motivaram a correção. A prévia que veio da sessão anterior foi guardada.
- O [checkpoint](modernizacao-catalogo.md) registra a comparação de
  desempenho. A aprovação visual humana permanece pendente.

## 2026-11-30 — Etapa 9.26, Inferno, lava e atmosfera

- O Inferno recebeu um atlas próprio de obsidiana, basalto e magma, com piso,
  parede, pilar e lava em 16 quadros. As decorações autorais mantêm posição,
  escala e rotação; a composição setorial acrescenta chaminés de magma,
  espirais de obsidiana, braseiros, quedas de lava e lajes rachadas em quatro
  nichos, com espaçamento mínimo de três tiles e reserva de atores, patrulhas,
  ondas, itens e adereços autorais.
- Dois efeitos ambientais reutilizáveis foram adicionados: bolhas de lava
  amostradas deterministicamente dos tiles de hazard e brasas ascensionais em
  área declarada. Ambos são validados pelo registro visual, usam o orçamento
  ambiental e não alteram o mapa lógico. As animações existentes cintilam as
  chamas, oscilam as correntes e deslocam os geysers.
- Os adversários, o mapa lógico, as colisões, as ondas, os itens, a progressão
  e a trilha original permanecem idênticos à referência legada.
- A [captura anterior](evidence/etapa-9-26/antes.png) e a
  [captura atual](evidence/etapa-9-26/depois.png) usam a mesma câmera WebGL,
  460 × 250, sem atores ou HUD, com a animação congelada em 1.300 ms.
  A aprovação visual humana está pendente.
- Cinco amostras por configuração, com 45 intervalos de frame por amostra,
  no mesmo Chromium headless, enquadramento e build de desenvolvimento.
  O legado foi medido resolvendo a apresentação legada no mesmo mapa.
  As métricas usam medianas por configuração, exceto o pior FPS instantâneo
  observado e a contagem de efeitos após a amostragem.

| Configuração | Montagem | FPS médio | Pior FPS | Frame mediano / p95 | Heap JS | Objetos | Efeitos ativos / criados | Animações |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Legada | 18,4 ms | 60,0 | 58,5 | 16,7 / 16,9 ms | 44,95 MiB | 1.604 | 0 / 0 | 0 |
| Inferno modernizado | 27,1 ms | 60,0 | 20,0 | 16,7 / 16,9 ms | 46,57 MiB | 1.684 | 36 / 47 | 8 |

O pior FPS de 20,0 ocorreu na primeira amostra moderna, um outlier de
inicialização; as demais amostras ficaram entre 58,8 e 59,5. As medições
incluem todos os objetos de cenário montados e a prévia ambiental em repouso.
O heap é o da página Chromium. A prévia não mede combate, memória de GPU nem
chamadas de desenho.

Passaram 4 testes dirigidos, 1.258 testes em 108 suítes, build, gates,
auditoria de segredos e verificação de whitespace.

## 2026-11-30 — Etapa 9.25, Torre do Relógio

- A Torre recebeu um atlas próprio de latão, cobre, madeira escura e pedra,
  com piso, parede, pilar e mecanismos em 16 quadros. As decorações autorais
  mantêm posição, escala e rotação; a composição setorial acrescenta rodas de
  escape, contrapesos e válvulas em quatro nichos, com espaçamento mínimo de
  três tiles e reserva de atores, patrulhas, ondas e itens.
- Um contrato declarativo de animação ambiental aceita rotação contínua,
  oscilação, deslocamento vertical e cintilação por adereço. Período,
  amplitude, fase e grupo de sincronização são validados pelo registro visual.
  O controlador compartilha o relógio da cena, preserva a pose-base e libera
  as inscrições no encerramento. O World Lab projeta as animações, expõe seus
  parâmetros no inspetor e marca os adereços animados. A captura aceita um
  instante determinístico para a evidência.
- Os adversários, o mapa lógico, as colisões, as ondas, os itens, a progressão
  e a trilha original permanecem idênticos à referência legada.
- A [captura anterior](evidence/etapa-9-25/antes.png) e a
  [captura atual](evidence/etapa-9-25/depois.png) usam a mesma câmera WebGL,
  460 × 250, sem atores ou HUD, com a animação congelada em 1.300 ms.
  A aprovação visual humana está pendente.
- Cinco amostras por configuração, com 45 intervalos de frame por amostra,
  no mesmo Chromium headless, enquadramento e build de desenvolvimento.
  O legado foi medido resolvendo a apresentação legada no mesmo mapa.
  As métricas usam medianas por configuração, exceto o pior FPS instantâneo
  observado e a contagem de efeitos após a amostragem.

| Configuração | Montagem | FPS médio | Pior FPS | Frame mediano / p95 | Heap JS | Objetos | Efeitos ativos / criados | Animações |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Legada | 27,2 ms | 60,0 | 58,1 | 16,7 / 16,8 ms | 44,23 MiB | 1.000 | 0 / 0 | 0 |
| Torre modernizada | 37,9 ms | 60,0 | 52,1 | 16,7 / 16,8 ms | 46,17 MiB | 1.059 | 22 / 27 | 10 |

As medições incluem todos os objetos de cenário montados e a prévia
ambiental em repouso. O heap é o da página Chromium. A prévia não mede
combate, memória de GPU nem chamadas de desenho.

Passaram 4 testes dirigidos, 1.254 testes em 107 suítes, build, gates,
auditoria de segredos e verificação de whitespace.

## 2026-11-30 — Etapa 9.24, Ruínas do Coliseu

- O Coliseu recebeu um atlas próprio de arenito queimado, degraus de
  travertino e ferro envelhecido. As decorações autorais existentes mantêm
  posição e escala; a composição setorial acrescenta seis troféus e escombros
  nos anéis superior e inferior, com espaçamento mínimo de três tiles e
  reserva das posições de atores, patrulhas, ondas e itens.
- O perfil espacial aditivo sintetiza três fontes no registro de áudio
  existente. Distância e deslocamento horizontal controlam ganho e panorama
  estéreo com transição suave; pausa, retomada, desativação e saída liberam
  osciladores e panners. O World Lab projeta posição, raio e ganho das fontes
  e desenha as regiões no inspetor. Partículas e luzes reutilizam o orçamento
  ambiental de 20 efeitos.
- Os adversários, o mapa lógico, as colisões, as ondas, os itens, a
  progressão e a trilha original permanecem idênticos à referência legada.
- A [captura anterior](evidence/etapa-9-24/antes.png) e a
  [captura atual](evidence/etapa-9-24/depois.png) usam a mesma câmera WebGL,
  460 × 250, sem atores ou HUD. Somente o resumo do Coliseu foi regenerado.
  A aprovação visual humana está pendente.
- Três amostras por configuração, com 45 intervalos de frame por amostra,
  no mesmo Chromium headless, enquadramento e build de desenvolvimento.
  O legado foi medido resolvendo a apresentação legada no mesmo mapa.
  As métricas usam medianas por configuração, exceto o pior FPS instantâneo
  observado e a contagem de efeitos após a amostragem.

| Configuração | Montagem | FPS médio | Pior FPS | Frame mediano / p95 | Heap JS | Objetos | Efeitos ativos / criados |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Legada | 32,8 ms | 60,0 | 59,5 | 16,7 / 16,8 ms | 44,36 MiB | 1.028 | 0 / 0 |
| Coliseu modernizado | 43,3 ms | 60,0 | 58,8 | 16,7 / 16,8 ms | 45,67 MiB | 1.079 | 20 / 26 |

As medições incluem todos os objetos de cenário montados e a prévia
ambiental em repouso. O heap é o da página Chromium. A prévia não mede
combate, memória de GPU nem chamadas de desenho.

Passaram 5 testes dirigidos, 1.250 testes em 106 suítes, build, gates,
auditoria de segredos e verificação de whitespace.

## 2026-11-30 — Etapa 9.23, Ruas de Vigrid

- A praça recebeu passagens de pedra, estuque, telhas, toldos e quatro
  fachadas de primeiro plano. As fachadas ajustam a ordem visual e a
  opacidade perto do jogador, usando os mesmos limites na prévia do World
  Lab. A iluminação reaproveita gradientes, motas e o orçamento da 9.22.
- O mapa, os adversários legados e as ondas permanecem preservados.
  A [auditoria e o checklist](modernizacao-catalogo.md) registram as
  capturas, os hashes e a comparação de desempenho.

## 2026-11-30 — Etapa 9.22, Nave da Catedral de Vigrid

- A Nave recebeu mármore com veios, colunas, bancos, mosaicos, detalhes em
  bronze e água em pixel art. As posições dos adereços existentes foram
  mantidas e a composição regional distribui 11 novos ornamentos. O teste
  compara todos os visuais dos adversários com a referência legada.
- A iluminação tem duas curvas de atenuação, fontes estáticas e pulsantes.
  Os gradientes sobrepostos delimitam as zonas da entrada, da água e do
  altar. A Nave usa um limite de 24 efeitos visíveis. O renderizador oculta
  e pausa efeitos afastados da câmera. O inspetor estrutural do World Lab
  mostra as fontes e abre a prévia com intensidade, alcance, camada e limite
  ajustáveis, além de exibir a contagem de efeitos ativos.
- A [captura anterior](evidence/etapa-9-22/antes.png) e a
  [captura atual](../src/assets/stage-summaries/level-02-nave--default.png)
  usam a mesma câmera WebGL, a 460 × 250, sem atores ou HUD. Somente o resumo
  da Nave foi regenerado. A aprovação visual humana está pendente.
- Três amostras por configuração, com 45 intervalos de frame por amostra,
  no mesmo Chromium headless, enquadramento e build de desenvolvimento.
  O legado foi medido resolvendo a apresentação legada no mesmo mapa.
  As métricas abaixo usam medianas por configuração, exceto o pior FPS
  instantâneo observado e a contagem de efeitos após a amostragem.

| Configuração | Montagem | FPS médio | Pior FPS | Frame mediano / p95 | Heap JS | Objetos | Efeitos ativos / criados |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Legada | 18,7 ms | 60,0 | 58,1 | 16,7 / 16,9 ms | 43,25 MiB | 1.000 | 0 / 0 |
| Nave, limite 24 | 21,2 ms | 60,0 | 58,8 | 16,7 / 16,9 ms | 45,09 MiB | 1.080 | 23 / 32 |
| Nave, limite 8 | 16,7 ms | 60,0 | 57,8 | 16,7 / 16,9 ms | 45,44 MiB | 1.080 | 8 / 32 |

Os números incluem todos os objetos de cenário montados e medem a prévia
ambiental em repouso. O heap é o da página Chromium. A prévia não mede
combate, memória de GPU nem chamadas de desenho. O orçamento limita a
atividade dos efeitos sem variar sua alocação inicial.

Passaram 33 testes dirigidos, 1.243 testes em 104 suítes, build, gates,
validação do Pages, auditoria de segredos e verificação de whitespace.

## 2026-11-30 — Etapa 9.21.1, adversários do Vestíbulo

- A avaliação humana aprovou o cenário da 9.21 e reprovou a substituição
  visual dos adversários. A remoção das substituições do Vestíbulo volta a
  usar a configuração legada de todos os arquétipos. O Affinity vermelho
  volta a usar `enemy_melee_anim`, o tint `0xf2cf68`, a escala 1 e os
  quadros de movimento, ataque e dano registrados pelo Boot original.
- O cenário aprovado, o resumo do seletor e os dados de gameplay
  permanecem idênticos. O AGENTS.md passa a exigir autorização humana
  explícita para alterar a apresentação ou o comportamento de adversários.
- As duas evidências WebGL usam o cenário aprovado e exibem quadros de
  movimento, ataque e dano de Affinity na escala e com o tint do jogo.
  [Apresentação reprovada](evidence/etapa-9-21-1/affinity-reprovado.png) ·
  [Apresentação restaurada](evidence/etapa-9-21-1/affinity-restaurado.png)
- A validação aprovou 20 testes dirigidos, 1.238 testes na suíte completa,
  build, gates, validação do Pages, auditoria de segredos e whitespace.

## 2026-11-27 — Etapa 9.21, Vestíbulo de Vigrid

- O Vestíbulo recebeu um atlas de mármore, alvenaria, colunas, vitrais e
  ornamentos em pixel art. Os 14 adereços originais mantêm suas posições.
  Doze novos elementos ocupam bordas autorizadas entre entrada, alas e saída.
- A composição agora aceita adjacência ortogonal e exclui posições reservadas
  por itens, inimigos, ondas e patrulhas. As seis luzes acompanham a posição
  resolvida das luminárias. Os adversários reutilizam a apresentação Puny
  da Passagem, com tons próprios e os mesmos parâmetros de combate do Vestíbulo.
- O ambiente foi inspecionado pelas [capturas WebGL antes](evidence/etapa-9-21/antes.png)
  e [depois](../src/assets/stage-summaries/level-01-vestibule--default.png),
  com o mesmo enquadramento de 460 × 250. Somente o resumo do Vestíbulo foi
  regenerado. A homologação humana segue pendente.
- Em uma amostra por versão, a montagem passou de 46,3 para 53,1 ms e o
  heap JavaScript do Chromium de 43,09 para 44,15 MiB. A medição não cobre
  FPS em combate, recursos nativos ou memória da GPU.
- A execução de fechamento em 2026-11-30 aprovou 1.238 testes em 103 suítes.
  Também passaram os 23 testes dirigidos, gates, build, validação do
  artefato do Pages, auditoria de segredos e verificação de whitespace.

## 2026-11-27 — Etapa 9.20, A Passagem Esquecida

- A cripta recebeu alvenaria em pixel art, variações de piso e parede,
  musgo, plintos, braseiros, luz localizada e motas animadas. A composição
  regional ocupa 12 posições e preserva o mapa lógico e os dados de gameplay.
- Os dois adversários usam as spritesheets Puny já presentes no projeto.
  Movimento, ataque, dano e a animação visual de morte mantêm o ciclo de
  combate existente. O World Lab usa a mesma apresentação do runtime.
- A [captura legada](evidence/etapa-9-20/antes.png) e a
  [captura atual](../src/assets/stage-summaries/level-01-forgotten-passage--default.png)
  mostram a mesma área da cripta, em Phaser WebGL, a 460×250. Somente a
  captura publicada desta fase foi regenerada.
- A montagem de 1.000 tiles levou 109,8 ms com a apresentação legada e
  123,9 ms com a atual no Chromium local. São amostras únicas de montagem,
  sem medição de FPS, latência de combate ou uso de GPU.
- A especificação e a instrução integral estão registradas na SPEC 9.20 e
  no registro 83. A homologação visual humana está pendente.
- As validações passaram com 20 testes dirigidos, 1.235 testes na suíte
  completa, gates, build, validador do Pages, auditoria de segredos e
  verificação de whitespace.

## 2026-11-27 — Integração das Etapas 9.18 e 9.19 à main

- A integração preserva o mapa em pixel art, os adversários aprovados e as
  27 capturas Phaser versionadas. A composição da entrada usa os elementos
  locais da 9.18, com a verificação de referências nas duas variantes adaptada
  do piloto de Guilherme. As evidências do piloto permanecem no repositório.
- O plano do capítulo registra a direção artística integrada e o uso de
  capturas Phaser no seletor. O workflow e o validador do GitHub Pages
  permanecem conforme `9aba5f2`.
- Os registros 81 e 82 em `prompts/` documentam a auditoria anterior e a
  autorização de integração direta.
- Validação local aprovada com 30 testes direcionados, 1.233 testes na
  suíte completa, gates, build, validador de artefato do Pages, auditoria
  de segredos e verificação de whitespace.

## 2026-11-18 — Etapa 9.16: identidade e desvinculação do repositório

- Auditoria Git: `main` foi atualizada por fast-forward para `origin/main`; os
  commits recentes de menu e documentação são de Jonas, enquanto as
  implementações de fases e campanha anteriores permanecem creditadas a
  Guilherme.
- README atualizado para o endereço do GitHub Pages do fork. A publicação
  ainda não existe: a URL respondeu HTTP 404, a API de Pages não retornou uma
  configuração e o workflow ativo não tem execuções nem deployments. É preciso
  habilitar Pages com GitHub Actions e publicar a branch `main`.
- Confirmado que o workflow existente já publica a `main` e que o Vite usa
  `base: './'`; nenhuma alteração em workflow, Vite ou assets foi necessária.
- Título HTML e metadados do pacote alinhados à identidade Umbra Trail.
- Créditos históricos, referências em registros arquivados e o remoto `upstream`
  foram preservados.
- Após a criação da PR, `origin/main` avançou com SPECs e conteúdo autoral de
  fases. Com autorização, a branch integrou o novo `main` sem reescrever
  histórico e preservou todas as entradas do índice de SPEC.
- A SPEC foi registrada antes da implementação em
  `SPEC/2026-11-18-etapa-9-16-identidade-repositorio.md`.
- Validações após integrar o `main`: `npm run check:gates` aprovado;
  `npm run build` aprovado; `npm test -- --runInBand` aprovado (100 suítes,
  1.221 testes); `git diff --check` aprovado.
- `git diff --check --cached` ao integrar `main` apontou espaços finais somente
  em arquivos vindos dos commits upstream; esses arquivos foram preservados sem
  alteração. O diff desta etapa permanece sem erros de whitespace.
- Integridade: HTML da build usa bundle relativo; os 82 recursos do manifesto
  Vite resolvem para arquivos da build ou URLs `data:` incorporadas. O teste
  automatizado teve uma primeira execução afetada por fixtures temporárias
  remanescentes de uma execução interrompida; após remover apenas esses
  resíduos, a suíte completa passou. A suíte final também informou que um
  worker foi finalizado à força após todos os testes passarem. A build emite
  avisos de API CJS obsoleta e bundle principal acima de 500 kB, sem falhar.

## 2026-11-23 — Etapa 9.17: ajustes do menu e pré-visualização das fases

- `main` e a árvore de trabalho foram confirmados antes da alteração; a
  `origin/main` foi integrada por fast-forward e a branch
  `fix/menu-preview-fases` foi criada.
- O diagnóstico mostrou que o seletor resolve a prévia pelo primeiro fundo
  disponível ou pelo piso. O fundo pode ser o tile genérico `puny_world`,
  enquanto fases com piso próprio ou panorama não são priorizadas como resumo.
- A mudança preserva ações de novo jogo, continuação e seleção de fase; remove
  apenas o botão e registro de navegação de Créditos do menu principal.
- A solução reutiliza os panoramas, canopies e pisos já existentes. Fases
  legadas continuam sem arte própria e usam o tile legado existente.
- SPEC registrada antes da implementação em
  `SPEC/2026-11-23-etapa-9-17-menu-preview-fases.md`.
- Implementação: o menu usa `NOVO JOGO`, remove o botão e o registro do menu
  para `CRÉDITOS`, e o seletor ignora `puny_world` como fundo genérico ao
  escolher uma arte temática disponível.
- Validações dirigidas: 30 testes passaram em menu, prévia e sessão de jogo.
- Validação completa com `NODE_OPTIONS=--max-old-space-size=4096`:
  `npm run check:gates`, `npm run build` e `npm test -- --runInBand` aprovados;
  a suíte final passou com 100 suítes e 1.223 testes.
- Verificação visual local: Novo Jogo visível, Créditos ausente, Minas com
  panorama, Flores com canopy, Igapó e Raiz com piso próprio e Palácio com sua
  canopy escura já existente. Fases legadas não possuem panorama próprio;
  usam o tile legado `tile_floor` como prévia reutilizada.

## 2026-11-24 — Etapa 9.18: modernização das Minas Corrompidas

- Confirmada a integração da PR #4 em `origin/main` (`8d99881`) e atualizada
  `main` por fast-forward; criada `feat/modernizacao-minas-corrompidas` a
  partir desse commit.
- Histórico do capítulo e catálogo conferido: a implementação das Minas foi
  criada por Guilherme Sandim no commit `8089093`; não havia alteração posterior
  concorrente nos arquivos verificados.
- Causa da descontinuidade: cinco panoramas de 2172 px eram posicionados com
  escala `0.34`, cobrindo cerca de 23 tiles frente a intervalos de até 40 tiles;
  os vazios deixavam expostos o piso pixel art, em contraste com o chão pintado
  dentro dos PNGs. Os inimigos estavam ligados a SVGs estáticos, cujas
  animações repetiam somente o quadro base.
- SPEC registrada antes do commit de implementação em
  `SPEC/2026-11-24-etapa-9-18-modernizacao-minas-corrompidas.md` (commits
  `867f4dd`, `f07641a` e `200fc0d`, todos documentais).
- Os mesmos cinco PNGs foram ampliados e reposicionados em sobreposição,
  acompanhando a trilha desde o spawn até a saída; o depth foi ajustado para
  manter obstáculos e atores legíveis.
- As duas variantes passaram a usar spritesheets Puny 128×114 e animações
  existentes de caminhada, ataque e dano, com tintas e escalas de Minas.
  Mapa lógico, waves, HP, objetivos, colisões, save e progressão não foram
  alterados. Os SVGs originais permanecem preservados e catalogados.
- Validações: `npm run check:gates`, `npm run build`, teste dirigido de Minas
  (12 testes), suíte completa (100 suítes/1.224 testes) e `git diff --check`
  aprovados. A primeira execução completa teve uma falha transitória em
  `architectureGates.test.ts` ao ler fixture removida; a suíte isolada e a
  repetição completa passaram. A tentativa de CLI do plano foi incompatível
  com capítulos de produção (a CLI espera `src/examples/chapters/`); o teste
  do próprio capítulo valida o plano de produção por `validateStagePlanFile`.
- A inspeção visual de runtime e capturas antes/depois não foram executadas:
  a sessão de Computer Use não autorizou uso do Chrome. PNGs de origem e
  spritesheets foram inspecionados, mas isso não substitui homologação no jogo.

## 2026-11-24 — Revisão humana da direção artística das Minas

- A homologação humana reprovou parcialmente `746d829`: os adversários e suas
  animações foram aprovados; o cenário foi reprovado por continuar parecendo
  uma ilustração de fundo, mesmo ampliada e sobreposta ao piso.
- Decisão: manter intactos sprites, animações, atributos e comportamento dos
  inimigos; remover as colocações de panorama do mapa jogável e compor o ambiente
  com tiles de rocha pixel art e elementos locais da mina.
- Os PNGs panorâmicos permanecem registrados como referências artísticas e
  imagens de resumo em "Selecionar Fase". Menu, seletor, geometria, colisões,
  missões, progressão e transições ficam fora da alteração.
- SPEC atualizada antes do novo código em
  `SPEC/2026-11-24-etapa-9-18-modernizacao-minas-corrompidas.md`; novo registro
  integral do prompt em `prompts/78-etapa-9-18-revisao-artistica-minas.md`.
- Implementação e validações: pendentes.
- Aprovação visual: pendente de nova avaliação humana; não inferir aprovação
  a partir de testes automatizados.
- Implementação revisada:
  - os cinco panoramas jogáveis foram removidos de
    `createMinasCorrompidasDecorations`;
  - adicionados atlases locais 32×32 de rocha Abandonada e Corrompida;
  - paredes e pilares das duas variantes usam os novos atlases;
  - os PNGs panorâmicos permanecem apenas como recursos de resumo no seletor;
  - os adversários aprovados no commit `746d829` não foram alterados;
  - a geometria, colisões, missão, progressão e transições não foram alteradas.
- Validações: testes dirigidos aprovados (18); `npm run build` aprovado;
  `npm run check:gates` aprovado; suíte completa aprovada (100 suítes,
  1.227 testes); `git diff --check` aprovado.
- Homologação humana visual continua pendente. Nenhuma aprovação foi declarada
  automaticamente.

## 2026-11-25 — Etapa 9.19: capturas reais do seletor de fases

- Na branch `feat/modernizacao-minas-corrompidas`, confirmados worktree limpo e
  HEAD igual a `origin/feat/modernizacao-minas-corrompidas` (`e83b441`).
- Diagnóstico: `resolveStagePreview` escolhe decoração de fundo e, como
  fallback, tile de piso; não captura o cenário montado. `StageMapRenderer`
  já desenha os mapas e decorações resolvidos e pode ser usado sem criar
  personagens ou HUD.
- O catálogo atual contém 19 fases carregáveis e oito variantes visuais em
  quatro fases. A interface tem quatro páginas na paginação atual (seis cartões
  por página, exceto a última) e não expõe seleção de variante; o cartão deve
  mostrar a captura da apresentação padrão.
- SPEC própria e registro v1 criados antes da implementação em
  `SPEC/2026-11-25-etapa-9-19-capturas-resumo-fases.md` e
  `prompts/79-etapa-9-19-capturas-reais-seletor.md`.
- Retomada pelo Codex. A SPEC e o prompt do Copilot foram preservados no
  commit `04c791e`; o código e os PNGs já estavam no diretório de trabalho.
  O registro da transição está em `prompts/80-etapa-9-19-retomada-codex.md`.
  A sessão informa a família GPT-6. O identificador exato e o esforço são
  desconhecidos.
- As 27 capturas de 460×250 foram reproduzidas em Phaser/WebGL. A primeira
  execução concluiu 25 alvos antes de um timeout; a segunda gerou as capturas
  restantes de Galeria e Santuário. As apresentações padrão e suas variantes
  equivalentes podem mostrar a mesma composição.
- Chromium verificou a textura exibida para cada uma das 19 fases em quatro
  páginas (6/6/6/1). No servidor local do
  Vite, o caminho é **Selecionar Fase** no menu principal.
- Validações finais aprovadas: 18 testes dirigidos, arquitetura e rastreabilidade,
  build, 100 suítes com 1.227 testes, diff e auditoria de segredos dos dois
  registros da etapa.
- Aprovação visual humana: pendente; capturas automatizadas não substituem a
  homologação do usuário.
