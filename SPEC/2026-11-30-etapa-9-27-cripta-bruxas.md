# Cripta das Bruxas, narrativa ambiental — Etapa 9.27

O mapa 40 × 25 mantém as câmaras, os pilares, o círculo central, as ondas, os
itens e as saídas. A apresentação usa pedra funerária, mármore, violeta, cera e
ouro envelhecido em pixel art. Decorações, animações e efeitos não participam
de colisão, navegação, dano ou ondas.

- Atlas próprio para piso, parede, pilar e adereços. As posições autorais
  existentes mantêm identidade, escala, rotação e tint. A composição setorial
  acrescenta cinco conjuntos narrativos — memorial, relicário, ritual,
  luto e oferendas — com estátuas, retratos, placas, coroas de espinhos,
  ossários, urnas, incensários, lajes, pedras rúnicas, grimórios, adagas,
  velas, véus, taças e castiçais. Cada conjunto respeita espaçamento mínimo e
  reserva atores, patrulhas, ondas, itens e adereços autorais.
- A narrativa é exclusivamente ambiental: os adereços contam a história do
  mausoléu sem texto, interação, callbacks ou novo estado de campanha. Efeitos
  existentes de espíritos, luz local, névoa, pulso e vaga-lumes são
  reutilizados; as animações existentes cintilam velas e retratos, oscilam
  véus, correntes e incensários e deslocam poeira e grimórios.
- O World Lab projeta adereços, animações e efeitos. A captura aceita um
  instante determinístico e mantém o resumo Phaser em 460 × 250, sem HUD ou
  atores. Todos os arquétipos de adversários continuam resolvendo a
  apresentação legada integral; mapa lógico, colisões, ondas, itens,
  progressão e trilha original são preservados.

Critérios observáveis: a resolução do tema contém todos os adereços autorais e
setoriais; nenhuma adição ocupa ator, patrulha, item ou adereço autoral; o mapa
lógico e os adversários permanecem iguais; animações e efeitos resolvem sem
diagnóstico de erro; o World Lab marca as animações; a captura compara a mesma
câmera antes e depois; as sobreposições ambientais cobrem todo o viewport da
captura mesmo com zoom reduzido, sem faixas retangulares.

Testes cobrem distribuição setorial, reservas, isolamento dos adversários,
resolução das animações e efeitos e projeção no World Lab. Antes e depois usam
a mesma câmera para evidência e amostras de desempenho. Homologação humana
permanece pendente.
