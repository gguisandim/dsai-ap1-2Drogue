# Inferno, lava e atmosfera — Etapa 9.26

O mapa 40 × 25 mantém as câmaras, as pontes de obsidiana, o lago de lava, os
itens e as saídas. A apresentação usa obsidiana, basalto, cinza e magma em
pixel art. Decorações, animações e efeitos não participam de colisão,
navegação, dano ou ondas.

- Atlas próprio para piso, parede, pilar e lava. As posições dos adereços
  existentes mantêm identidade, escala e rotação. A composição setorial
  adiciona chaminés de magma, espirais de obsidiana, braseiros e quedas de
  lava em nichos autorizados, com espaçamento mínimo e reserva de atores,
  patrulhas, ondas, itens e adereços autorais.
- Dois efeitos ambientais reutilizáveis ampliam a qualidade visual: bolhas de
  lava amostradas deterministicamente dos tiles de hazard e brasas ascensionais
  em uma área declarada. Ambos são validados pelo registro visual, usam apenas
  o orçamento ambiental e não alteram o mapa lógico.
- As animações ambientais existentes são reutilizadas para cintilação das
  chamas, oscilação das correntes e deslocamento dos geysers. O World Lab
  projeta efeitos e animações, e a captura aceita um instante determinístico.
- Todos os arquétipos de adversários continuam resolvendo a apresentação
  legada integral. Mapa lógico, colisões, ondas, itens, progressão e trilha
  original são preservados. O resumo Phaser mantém 460 × 250, sem HUD ou
  atores.

Testes cobrem distribuição setorial, reservas, isolamento dos adversários,
resolução das animações, validação dos novos efeitos e projeção no World Lab.
Antes e depois usam a mesma câmera para evidência e amostras de desempenho.
Homologação humana permanece pendente.
