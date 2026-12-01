# Torre do Relógio — Etapa 9.25

O mapa 40 × 25 mantém as salas laterais, o vão central, o piso de água e as
saídas. A apresentação mecânica usa latão, cobre, madeira escura e pedra,
com engrenagens, pêndulo, mostrador e correntes em pixel art. Decorações e
animações não participam de colisão, navegação ou dano.

- Atlas próprio para piso, parede, pilar e mecanismos. As posições dos
  adereços existentes mantêm identidade, escala e rotação. A composição
  setorial adiciona rodas de escape, contrapesos e válvulas em nichos
  autorizados, com espaçamento mínimo e reserva de atores, patrulhas,
  ondas e itens.
- Um contrato declarativo de animação ambiental reutilizável define rotação
  contínua, oscilação, deslocamento vertical e cintilação por adereço.
  Período, amplitude, fase e grupo de sincronização são validados pelo
  registro visual. Um controlador compartilha o relógio da cena, preserva a
  pose-base, pausa com a cena e libera inscrições no encerramento.
- O World Lab projeta as animações, mostra seus parâmetros no inspetor e
  marca os adereços animados. A prévia Phaser executa o mesmo controlador
  usado no jogo. A captura aceita um instante de animação para evidência
  determinística.
- Todos os arquétipos de adversários continuam resolvendo a apresentação
  legada integral. Mapa lógico, colisões, ondas, itens, progressão e trilha
  original são preservados. O resumo Phaser mantém 460 × 250, sem HUD ou
  atores.

Testes cobrem distribuição setorial, reservas, resolução das animações,
validação de configurações inválidas, matemática do controlador, ciclo de
vida, isolamento dos adversários e projeção no World Lab. Antes e depois
usam a mesma câmera para evidência e amostras de desempenho. Homologação
humana permanece pendente.
