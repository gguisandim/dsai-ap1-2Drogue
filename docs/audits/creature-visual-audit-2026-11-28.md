# Auditoria técnica e visual de criaturas — 2026-11-28

## Escopo inspecionado

Foram inspecionados o preload da `BootScene`, as entidades `Enemy`,
`RangedEnemy` e `BossEnemy`, a instanciação em `GameScene`, os contratos e o
registry de apresentação de fases, os manifests dos capítulos, o World Lab, os
testes diretamente relacionados e todos os assets cujo nome ou consumo indica
inimigo, criatura, guardião ou chefe.

## Inventário executável

| Origem | Arquétipos e aparência | Animação | Situação após a etapa 1 |
|---|---|---|---|
| Legado/procedural | `affinity`, `applaud`, `fortitudo`, `miniboss` | `enemy_melee.png`, `enemy_ranged.png`, `boss_guardian.png`; 512×342, 12 quadros | Preservado como fallback e referência |
| Floresta das Raízes | comum e distância | antes: Puny guerreiro/arqueiro com `tint`; agora: `raiz-cipo` e `raiz-broto` | Redesenhado |
| Igapó das Memórias | comum e distância | antes: os mesmos Puny com azul/verde; agora: `igapo-afogado` e `igapo-lanternario` | Redesenhado |
| Coração Corrompido | comum e distância | antes: os mesmos Puny com outro `tint`; agora: `coracao-estilhado` e `coracao-oraculo` | Redesenhado |
| Jardins das Flores Veladas | guardião/polinizador, natural e corrompido | Puny guerreiro/arqueiro com variação de `tint` | Placeholder visual; etapa 2 |
| Minas Corrompidas | toupeira, broto, guardião e coração | quatro SVGs de quadro único; animações formais repetem `__BASE` | Silhuetas próprias, mas movimento placeholder; etapa 2 |
| Palácio do Credor | lacaio, arqueiro, miniboss e Credor | comuns/miniboss reutilizam Puny; Credor tem folha 4×3 própria | Chefe reaproveitável; comuns/miniboss na etapa 2 |
| Texturas procedurais | `enemy_affinity`, `enemy_applaud`, `boss_fortitudo`, `boss_temperantia` | primitivas geradas por `TextureGenerator` | Mantidas por compatibilidade; não usadas pelas três apresentações novas |

O catálogo público implementado continua tendo três identidades narrativas
(`affinity`, `applaud`, `fortitudo`). O contrato de fases também aceita os aliases
`ranged`, `miniboss` e `boss`; `GameScene` os normaliza somente para escolher a
classe concreta e preserva o tipo narrativo no evento de derrota.

## Caminho de instanciação atual

1. O encontro da fase fornece `type`, posição, nível, patrulha e, quando
   aplicável, HP autoral.
2. `StageVisualRegistry` resolve o arquétipo para um `ResolvedStageSprite` com
   texture key, animações, profundidade e `tint` opcional.
3. `GameScene.spawnSingleEnemy` instancia `Enemy` para corpo a corpo,
   `RangedEnemy` para `ranged`/`applaud` e `BossEnemy` para boss/miniboss.
4. A apresentação altera textura/animação/profundidade; a classe mantém IA,
   atributos, body, drops e sinais narrativos.
5. `BootScene` carrega as folhas e registra `walk` (0–3), `attack` (4–7) e
   `hurt` (8–11). Parado usa o quadro 0; morte ainda não é um estado de animação
   público e termina por remoção atrasada.

## Diferenças comportamentais preservadas

| Papel | Tamanho exibido | Body e offset | Leitura comportamental |
|---|---:|---|---|
| Corpo a corpo | 72×64 | 44×58 em (42,48) | perseguição, antecipação vermelha, investida e onda curta |
| Distância | 78×69 | 42×56 em (43,46) | recuo, preparação amarela, projétil e disparo triplo periódico |
| Chefe | 126×112 | 58×70 em (35,38) | mais vida/dano, movimento lento e aceleração na segunda fase |
| Miniboss | 75,6×67,2 | body do chefe em escala 0,6 | mesma classe do chefe com HP autoral menor |

Não existem frames direcionais nem `flipX` nas entidades; todas as folhas têm
orientação visual única. Essa limitação não foi alterada para evitar expansão do
contrato e risco de incompatibilidade.

## Problemas encontrados

- As três regiões prioritárias compartilhavam dois humanoides e dependiam de
  filtro de cor para identidade regional.
- O arqueiro Puny comunicava “distância”, mas não o universo amazônico; o
  guerreiro comunicava “soldado”, não criatura.
- `idle` não é reproduzido para inimigos: o runtime para a animação e fixa o
  frame 0, embora o contrato aceite a chave.
- O contrato não possui `death`; prometer quatro quadros de morte nesta etapa
  criaria arte sem consumidor.
- A textura do projétil à distância continua global (`proj_divine_arrow`) e não
  acompanha a apresentação da fase.
- Minas possui identidades próprias, porém suas três animações são o mesmo
  quadro estático.
- Comuns/minibosses do Palácio e criaturas dos Jardins ainda reutilizam Puny.
- As folhas legadas têm boa variação de pose e podem continuar como fallback,
  mas suas silhuetas demoníaca/arqueira/guardião não correspondem às regiões
  amazônicas.

## Implementação desta etapa

- Seis folhas regionais autorais, 4×3 e RGBA, com margem segura por célula.
- Um catálogo puro com hashes, dimensões, papéis, região e procedência.
- Preload e registro de animações centralizados sem dependência nova.
- Floresta, Igapó e Coração selecionam as novas folhas declarativamente, sem
  `tint` global e sem alteração da `GameScene`.
- World Lab reconhece a procedência e expõe as novas folhas e animações.
- Teste de integridade valida hash, alpha, preenchimento dos 12 quadros e
  ausência de pixels nas bordas das células.

## Reaproveitamento e redesenho

Reaproveitar: grade 4×3, temporizações, folhas legadas como fallback, Credor como
chefe dedicado e silhuetas SVG das Minas como base de uma animação futura.

Redesenhar depois: Jardins (dois comuns × duas variantes), comuns/miniboss do
Palácio e animações das quatro entidades das Minas. Chefes genéricos devem ser
substituídos somente quando a fase que os usa tiver direção própria definida.

## Recomendações para a etapa 2

1. Adicionar `death` opcional ao contrato e à entidade, com fallback para a
   remoção atual, antes de produzir arte de morte.
2. Tornar `idle` efetivamente reproduzível sem mudar a lógica de movimento.
3. Declarar visual de projétil por sprite ou apresentação para remover a flecha
   divina do Igapó/Coração sem alterar dano, velocidade ou colisão.
4. Planejar orientação horizontal (`flipX`) com teste de origem e offset; não
   criar folhas direcionais completas sem necessidade.
5. Animar as identidades próprias das Minas e redesenhar Jardins/Palácio em
   entregas isoladas, com a mesma grade e o mesmo catálogo.

## Validação executada

- `npm run check:gates`: aprovado; 957 arquivos e 3491 dependências nos gates
  arquiteturais, 78 registros v1 e 8 legados aceitos na rastreabilidade.
- `npm run build`: aprovado; 879 módulos transformados e as seis folhas
  regionais emitidas no artefato de produção.
- `npm run validate:pages`: aprovado; 70 arquivos, 69 assets e 68 URLs.
- `npm test -- --runInBand`: 102 suítes e 1233 testes aprovados.
- Homologação Phaser/World Lab: Floresta 6/6 e Igapó 7/7 waypoints aprovados;
  Coração renderizou e capturou as duas criaturas, mas fechou 4/7 porque três
  waypoints genéricos do roteiro de captura não são alcançáveis nessa fase.
