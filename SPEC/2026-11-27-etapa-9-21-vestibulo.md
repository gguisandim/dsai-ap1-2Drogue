# Vestíbulo da Catedral de Vigrid — Etapa 9.21

O salão de entrada conserva a narrativa de uma santidade em declínio. O piso
legado repetido e os adereços genéricos deixam pouco contraste entre o acesso,
as alas e os portais. A nova apresentação usa mármore frio, bronze gasto,
vitrais violáceos e fontes de luz âmbar. O corredor de combate permanece legível.

- O Vestíbulo mantém seu ID, mapa lógico, inimigos, ondas, itens, áudio,
  afiliação de campanha e saídas do formato legado. Nenhum outro mapa muda.
- O atlas próprio da catedral traz variações de piso, parede e coluna e
  reinterpreta os adereços já posicionados. As novas decorações têm escala
  local e ocupam regiões autorizadas ao longo do salão.
- A composição determinística da 9.20 aceita uma restrição opcional de
  adjacência ortogonal. Os novos adereços encostam em paredes ou colunas,
  evitando posições de atores, ondas, patrulhas, itens e adereços existentes.
- A luz e as partículas são declarativas. A luz de cada nova luminária usa
  sua posição resolvida, sem física ou alterações de combate. O World Lab
  recebe os mesmos adereços, camadas e efeitos do runtime.
- Os adversários usam integralmente a apresentação legada anterior a
  `2ff04a7`, conforme a correção 9.21.1.
- O resumo é uma captura Phaser de 460 × 250 sem atores ou HUD. Só o PNG do
  Vestíbulo é regenerado.

Os testes verificam adjacência, determinismo, referências, ocupação, luzes
alinhadas às luminárias e isolamento de estágios. As capturas antes e depois
usam a mesma câmera. A verificação de desempenho registra o tempo de montagem
do cenário e distingue heap JavaScript de memória de GPU.

## Correção 9.21.1 — 2026-11-30

A avaliação humana aprovou o ambiente e reprovou as substituições Puny
dos adversários em `2ff04a7`. O Vestíbulo volta a resolver os visuais
legados de todos os arquétipos, incluindo `enemy_melee_anim` para Affinity,
com o tint original `0xf2cf68`, escala 1 e animações originais de movimento,
ataque e dano. O ciclo de morte volta à apresentação legada. Mantêm-se o
cenário aprovado, a captura do seletor e todos os dados de gameplay.

O teste de integração usa a entrada normal do seletor e compara a resolução
dos adversários com a referência legada integral. As evidências visuais
comparam as apresentações reprovada e restaurada no mesmo cenário.
