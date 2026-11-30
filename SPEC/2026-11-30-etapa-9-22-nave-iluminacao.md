# Nave da Catedral de Vigrid — Etapa 9.22

A Nave conserva a história do salão cerimonial profanado. O mármore axial,
as fileiras de bancos, os pilares, a água central e o altar organizam o
espaço. O atlas da Nave enfatiza a simetria por meio de pedra marfim gasta,
mosaicos verdes e bronze, com luz quente no altar e fria sobre a água.

- O mapa lógico, as colisões, o áudio, os encontros e a progressão seguem
  inalterados. A apresentação de todos os adversários resolve para a
  referência legada integral, sem novas artes.
- A composição 9.21 reutiliza as posições legadas dos adereços, com IDs
  visuais próprios da Nave e ornamentos distribuídos sem ocupar pontos
  reservados.
- O renderizador suporta fontes com gradiente de atenuação, cor, intensidade,
  alcance, profundidade e pulsação opcional. Gradientes de grande raio
  sobrepostos criam transições espaciais de atmosfera. Partículas usam o
  sistema existente. A Nave é a primeira fase que adota o orçamento optativo
  de efeitos, com ocultação e pausa dos efeitos fora da câmera.
- O World Lab inspeciona posição, alcance, intensidade, camada e orçamento
  dos efeitos. O pipeline de captura mede montagem, FPS e distribuição de
  intervalos de frame, objetos, efeitos ativos e heap disponível no Chromium.
  A comparação usa pelo menos três amostras WebGL e inclui um orçamento reduzido.
- A captura do seletor continua em 460 × 250, sem personagens ou HUD. Somente
  o PNG da Nave é atualizado, com evidência legada no mesmo enquadramento.

Testes verificam integração pelo seletor, igualdade com a apresentação
legada dos adversários, isolamento das fases anteriores, validação dos
efeitos e seleção determinística de efeitos visíveis dentro do orçamento.
O build, os gates, a suíte completa e o artefato do Pages devem passar.
A homologação visual humana permanece pendente.
