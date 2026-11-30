# Ruínas do Coliseu — Etapa 9.24

O mapa legado mantém a arena de areia, as arquibancadas, as entradas
laterais e o portão. O atlas do Coliseu usa arenito queimado, degraus
de travertino e ferro envelhecido, com brasas nos acessos e poeira na arena.

- A composição por setores mantém os adereços existentes e distribui
  ornamentos com espaçamento mínimo e reserva de posições jogáveis.
  O espaçamento optativo preserva a distribuição das demais fases.
- O perfil espacial aditivo resolve fontes sonoras sintetizadas dentro do
  registro existente. Distância e posição horizontal controlam volume e
  panorama estéreo, com transição suave e limite de fontes. Pausa,
  retomada, som desabilitado e saída da fase respeitam o ciclo de vida
  do gerenciador de áudio e as restrições de autoplay.
- O World Lab inspeciona posição, alcance e volume máximo de cada fonte.
  Partículas e luzes reutilizam o orçamento ambiental do renderizador.
- A apresentação dos adversários permanece idêntica à referência legada.
  Mapa lógico, colisões, ondas, itens, progressão e trilha original são
  preservados. O resumo Phaser mantém 460 × 250, sem HUD ou atores.

Testes verificam distribuição, resolução das fontes, atenuação, isolamento
dos adversários e transições de áudio. Antes e depois usam a mesma câmera
para evidência e amostras de desempenho. Homologação humana permanece pendente.
