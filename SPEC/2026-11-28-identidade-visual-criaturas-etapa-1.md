# Identidade visual de criaturas — Etapa 1 *(2026-11-28)*

## Contexto e diagnóstico

As três regiões jogáveis da campanha amazônica reutilizam personagens humanoides
do pacote Puny para os arquétipos comuns `affinity` e `applaud`. A Floresta das
Raízes e o Igapó das Memórias diferenciam esses personagens principalmente por
`tint`; o Coração Corrompido volta a usar as mesmas folhas com outra paleta. Isso
reduz a identidade regional, deixa o papel do ataque dependente da cor e faz o
conteúdo parecer provisório apesar de o contrato visual já aceitar sprites por
fase.

O runtime suporta três sequências para inimigos (`walk`, `attack` e `hurt`) em
folhas 4 × 3. O estado parado usa o primeiro quadro de `walk`. Não existe hoje
um estado público de animação de morte: a entidade desativa o corpo e é removida
após 360 ms. Esta etapa não inventa um estado que o motor não consome.

## Decisão

Criar seis folhas autorais de criaturas comuns, duas por região, mantendo a
grade de 12 quadros de 128 × 114 px e os contratos existentes:

| Região | Corpo a corpo (`affinity`) | À distância (`applaud`) |
|---|---|---|
| Floresta das Raízes | `raiz-cipo` — massa baixa de tronco, raízes e seiva | `raiz-broto` — caule alto assimétrico, vagens e cipós de disparo |
| Igapó das Memórias | `igapo-afogado` — madeira encharcada, algas e máscara oca | `igapo-lanternario` — forma flutuante de raízes, limo e luz aquática |
| Coração Corrompido | `coracao-estilhado` — raízes quebradas em torno de núcleo instável | `coracao-oraculo` — silhueta esguia com núcleo exposto e fragmentos orbitais |

Cada criatura deve ter silhueta reconhecível sem depender de `tint`. A paleta da
Floresta usa verdes musgo, madeira quente e seiva âmbar; a do Igapó usa azul
petróleo, madeira fria, algas e ciano pálido; a do Coração usa carvão vegetal,
magenta de corrupção e acentos de seiva doente. A antecipação do ataque deve
aparecer na pose e na concentração do elemento emissor, não apenas em filtros.

Os arquivos ficam em `src/assets/creatures/<regiao>/`, separados dos sprites
legados. Um catálogo de preload descreve texture key, caminho, dimensões e
prefixo das animações. Os manifests continuam selecionando a aparência por IDs
estáveis de `StageSpriteDefinition`; `GameScene`, classes de inimigo, IA, dano,
atributos, alcance, colisões, progressão, mapas e narrativa não mudam.

As folhas originais e os personagens Puny permanecem no repositório como
fallback e referência. Nenhum asset existente é sobrescrito.

## Compatibilidade e enquadramento

- cada folha tem exatamente 512 × 342 px, 12 quadros e células de 128 × 114 px;
- linhas 1, 2 e 3 continuam representando `walk`, `attack` e `hurt`;
- o conteúdo visível cabe na margem segura de cada célula e mantém os pés em
  torno da mesma linha de base;
- `Enemy`, `RangedEnemy` e `BossEnemy` preservam `displaySize`, `setSize` e
  `setOffset`; metadados de colisão visual são somente documentais;
- o renderer continua pixel-perfect e não recebe shaders ou dependências;
- apresentações legadas, fases procedurais e capítulos não alterados continuam
  resolvendo os sprites anteriores;
- World Lab recebe as dimensões, origem, perspectiva e spritesheets por meio do
  contrato já existente.

## Feedback visual

Os novos quadros de ataque devem mostrar preparação, liberação e recuperação.
Os quadros de dano devem deslocar a massa e contrair os elementos luminosos.
O feedback de cor já existente no runtime continua como camada complementar;
esta etapa não altera temporização, projéteis, hitboxes nem eventos de combate.

## Procedência

Os seis assets são produzidos especificamente para o Umbra Trail com geração de
imagem assistida e acabamento local. O README do diretório registra finalidade,
grade, processo e ausência de fontes externas. Não são incorporados sprites de
terceiros nem marcas registradas.

## Critérios observáveis

1. Floresta, Igapó e Coração resolvem texture keys diferentes para `affinity` e
   `applaud`, sem alterar os arquétipos dos encontros.
2. As seis texturas existem, têm 512 × 342 px, 12 células válidas e transparência.
3. Cada sprite declara `walk`, `attack` e `hurt`, e todas as animações são
   registradas pelo Phaser antes da `GameScene`.
4. As apresentações não dependem de `tint` para distinguir região ou papel.
5. Instanciar as novas texturas preserva os tamanhos exibidos, bodies e offsets
   atuais de `Enemy` e `RangedEnemy`.
6. World Lab expõe as novas texture keys e metadados de spritesheet.
7. Legado e capítulos fora do escopo continuam usando seus recursos atuais.
8. Build de produção inclui os seis PNGs com caminhos compatíveis com GitHub
   Pages.
9. Capturas reais demonstram enquadramento e legibilidade em pelo menos um
   encontro da Floresta, do Igapó e do Coração, quando o navegador local estiver
   disponível.

## Testes e validação

- teste dirigido do catálogo de criaturas e integridade PNG;
- testes de apresentação de entidades, Floresta, Igapó/Coração e World Lab;
- `npm run check:gates`;
- `npm run build`;
- `npm test -- --runInBand`;
- `git diff --check`;
- inspeção visual das folhas e, quando possível, dos três encontros no Phaser.

## Fora do escopo

Chefes e minibosses, novo estado de morte, animação direcional, mudança de
atributos, IA, dano, projéteis, colisões, progressão, mapas, missões, diálogos,
estrutura de campanha e refatoração ampla do sistema de entidades.

## Etapa seguinte recomendada

Criar identidade própria para minibosses e chefes, adicionar um estado público
opcional de morte ao contrato de animações e avaliar variantes direcionais sem
invalidar as folhas 4 × 3 desta etapa.
