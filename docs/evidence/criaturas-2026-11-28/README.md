# Evidência visual — criaturas regionais *(2026-11-28)*

## Comparação

![Comparação das folhas genéricas e das seis criaturas regionais](./comparacao-sprites.png)

A primeira linha mostra as folhas genéricas legadas. As três linhas seguintes
mostram, respectivamente, Floresta das Raízes, Igapó das Memórias e Coração
Corrompido. Em cada linha, corpo a corpo fica à esquerda e distância à direita.

## Capturas reais do Phaser

| Região | Evidência | Resultado do runtime |
|---|---|---|
| Floresta das Raízes | [antes](./floresta-antes.png) · [depois](./floresta-depois.png) | `PASS`; seis marcos, Phaser e movimento reais |
| Igapó das Memórias | [depois](./igapo-depois.png) | `PASS`; sete marcos, dois inimigos ativos e dano real |
| Coração Corrompido | [depois](./coracao-depois.png) | Phaser executado e dois inimigos ativos; quatro de sete marcos passaram |

A captura antiga da Floresta registra o placeholder Puny usado antes desta
etapa. A captura nova preserva a mesma fase e o mesmo tamanho de body, mas troca
a silhueta humanoide por uma criatura de raízes e seiva.

No Coração, o harness de `--capture` reutilizou três coordenadas nomeadas da
Floresta (`entrada`, `guardiao` e `saida`) que não são alcançáveis nessa fase.
Por isso o relatório agregado foi `FAIL`, embora o carregamento de texturas, o
Phaser real, a câmera, os inimigos e quatro marcos tenham sido executados. A
captura de combate demonstra as duas novas silhuetas; a falha não foi tratada
como aprovação da navegação.

## Inspeção

- As seis folhas têm 512×342 px, alpha RGBA e 12 células preenchidas.
- Cada célula tem margem transparente mínima de quatro pixels para impedir
  vazamento de atlas.
- O enquadramento em runtime mantém os tamanhos de 72×64 (corpo a corpo) e
  78×69 (distância) e as hitboxes existentes.
- Floresta e Igapó permanecem legíveis sobre fundos de baixo contraste; Coração
  usa magenta somente no núcleo, evitando depender de um `tint` global.
