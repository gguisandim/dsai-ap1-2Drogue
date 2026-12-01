# Campanha principal reduzida de seis fases

**Data:** 2026-11-30  
**Estado:** especificação anterior à implementação.

## Decisão

Adicionar uma campanha principal linear, fixa e explícita:

1. `stage.raiz-do-mundo.santuario`
2. `stage.aguas.igapo-das-memorias`
3. `stage.aguas.coracao-corrompido`
4. `level_08_paradiso` (Jardins das Flores Veladas)
5. `stage.corrupted.minas`
6. `stage.final.palacio-do-credor`
7. `campaign.complete`

A nova run usa o `CampaignRouter`, `PhysicalExitResolver`, `CampaignExitBinder`,
`StageLoader`, narrativa e journal de recompensas existentes. Não altera nem
reinterpreta `UMBRA_CAMPAIGN_ROUTE_SLICE`, a campanha clássica macro, nem as
políticas aleatória/personalizada.

O grafo fixo é dado canônico versionado, não uma composição aleatória: seis nós
estáveis de ocorrência por `campaignId`/`runId`, três atos com dois nós cada e
marcos nos nós 2, 4 e 6. Cada aresta forward referencia a saída física declarada
pelo capítulo de origem; a última termina em `campaign.complete`.

As dependências de capítulo declaram as saídas cross-chapter da rota:
`chapter.aguas` depende da revisão 2 de Jardins, Jardins depende da revisão 1 de
Minas, e Minas depende da revisão 1 do Palácio. A dependência de `chapter.aguas`
em `legacy.verse` continua preservada para o percurso clássico. Esses vínculos
validam referências sem transformar regiões planejadas em conteúdo concluído.

As definições de fase existentes permanecem únicas. Saídas específicas da nova
rota são adicionadas aos manifests quando a saída atual serve à compatibilidade
da campanha clássica. Capítulos de Minas e Palácio continuam individual-only
no catálogo de composição; isso não impede sua inclusão declarativa nesta rota
canônica fixa.

## Persistência e compatibilidade

- Nova chave aditiva: `umbra-trail-main-campaign-v1`.
- Envelope e estado permanecem `umbra-trail-run-save` v1 e
  `CampaignRunState` v1, validados pelos serviços existentes.
- `campaignId`, `campaignRevision`, `graphId`, `runId`, `stageId`,
  `manifestRevision` e `stageInstanceId` são estáveis e distintos.
- O save clássico `umbra-trail-run-v1`, saves compostos e saves narrativos
  existentes não são regravados nem migrados implicitamente.
- Continuar restaura o grafo persistido e recusa estado inválido ou revisão
  incompatível sem sobrescrever bytes.
- Um snapshot aditivo no estado da run salva HP, mana, halos e a ocorrência da
  fase atual. Ele é validado, atualizado quando os recursos mudam e antes das
  transições; runs antigas que não possuem o snapshot continuam válidas. Ao
  avançar para outra ocorrência, o snapshot anterior é removido para que os
  recursos sigam as regras existentes de entrada da fase e nunca sejam
  associados à identidade da ocorrência errada.
- Transições e recompensas são idempotentes pelo `CampaignRouter`.

## Acesso narrativo e conclusão

Cada fase mantém suas condições declaradas de missão, encontro e saída. O
acesso ao router é derivado do estado narrativo do estágio, sem flag injetada.
A saída final de Palácio só fica disponível após derrotar o Credor e executar
os comandos de epílogo declarados. A run só marca `completed` ao atravessar a
saída física final; então mostra a tela de conclusão e abre `CreditsScene`.
A cena de créditos é registrada no Phaser. Retornar dos créditos leva ao menu.

Uma run concluída não pode ser retomada. Uma nova run tem identidade nova e
substitui somente a chave da campanha principal após confirmação segura.

## Correção do atlas da Floresta

`world-root-ground.svg` é um atlas horizontal 128×32 com quatro quadros 32×32.
O preload registra-o como spritesheet (em vez de textura single-frame), para que
frames 0–3 declarados pelo tileset estejam disponíveis. A correção não altera o
asset, seu hash, mapa lógico nem colisões.

## Critérios verificáveis

1. O console Phaser não emite warning de frame ausente para
   `world_root_ground`; a textura expõe quatro frames.
2. O menu permite iniciar e continuar a campanha principal separadamente da
   campanha clássica, sem substituir o save clássico; o guia inicial de
   controles pode ser dispensado por interação real no Phaser, liberando
   simulação, física e combate.
3. O grafo real tem exatamente os seis `stageId`s na ordem acima, cinco
   transições físicas entre fases e uma transição física final para conclusão.
4. O router rejeita saída bloqueada, destino inválido e confirmação duplicada;
   missão e eventos do capítulo desbloqueiam apenas a saída declarada.
5. Save de campanha ativa sobrevive ao reload e continua na fase e ocorrência
   corretas; HP, mana e halos são restaurados, uma derrota reinicia a mesma
   ocorrência sem abandonar o grafo, e save inválido/revisão desconhecida falha
   sem sobrescrita.
6. A run concluída é persistida, não aparece como retomável e não entrega
   recompensas ou transições duplicadas.
7. A saída do Palácio após a missão do Credor registra conclusão, epílogo,
   tela de encerramento, créditos e retorno ao menu.
8. A homologação E2E só marca PASS para ações reais no Phaser; sem teleportes,
   alteração artificial de HP/flags/posição, carregamento manual de destino ou
   chamada direta de conclusão.
9. Testes dirigidos, gates, build, suíte completa e `git diff --check` passam.

## Validação E2E

Executar no Chromium/Edge pelo menu: iniciar campanha, jogar e concluir cada
fase, atravessar cada portal físico, confirmar continuidade após reload em pelo
menos um ponto intermediário, derrotar o chefe, concluir pelo portal, assistir
epílogo/créditos e retornar ao menu. Capturar screenshots e console em
`.tmp/qa-campaigns/`. Cenários impossíveis de concluir honestamente ficam
`FAIL` ou `UNKNOWN`, nunca PASS por substituição headless.
