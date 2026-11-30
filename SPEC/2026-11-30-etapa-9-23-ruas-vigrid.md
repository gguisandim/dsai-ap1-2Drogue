# Ruas de Vigrid — Etapa 9.23

O mapa 40 × 25 mantém a praça da fonte, as duas alas de mercado e as rotas
de entrada e saída. A apresentação urbana destaca calçadas de pedra,
fachadas de estuque e telha, toldos, vegetação e luz âmbar. Decorações e
camadas não participam de colisão ou navegação.

- Atlas próprio para piso, parede, pilar e adereços. As posições existentes
  mantêm identidade e escala. A composição por regiões adiciona fachadas
  junto às paredes sem reservar novas áreas físicas.
- Fachadas de primeiro plano têm oclusão por proximidade com o jogador
  e transparência gradual. A regra usa seus limites visuais e preserva a
  opacidade original ao afastar-se. O renderer gerencia inscrição e limpeza.
  O World Lab expõe as fachadas oclusivas entre as decorações inspecionáveis.
- Luz regional, motas e movimento discreto de tecido reutilizam a iluminação
  e os efeitos existentes. O limite ambiental continua optativo por fase.
- Todos os arquétipos de adversários continuam resolvendo a apresentação
  legada integral e o mapa, dados de inimigos, ondas e itens são preservados.

Testes dirigidos cobrem propriedade visual de oclusão, interpolação,
integração pelo seletor e igualdade com a referência legada de inimigos.
O resumo é atualizado pelo pipeline Phaser e a evidência legada usa a mesma
câmera. A montagem, o heap e os tempos de frame são amostrados antes e depois.
