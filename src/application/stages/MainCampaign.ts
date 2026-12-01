import type { CampaignGraph } from '../../stages';
import type { BiomeId } from '../../procedural';
import {
  CAMPAIGN_MAIN_SIX_TOPOLOGY_ID,
  CampaignGraphValidator,
} from '../../stages';
import type { StageCatalogService, StageRegistry } from '../../stages';

export const MAIN_CAMPAIGN_ID = 'campaign.umbra-trail.main-six';
export const MAIN_CAMPAIGN_REVISION = 1;
export const MAIN_CAMPAIGN_RUN_STORAGE_KEY = 'umbra-trail-main-campaign-v1';

export const MAIN_CAMPAIGN_STAGE_IDS = Object.freeze([
  'stage.raiz-do-mundo.santuario',
  'stage.aguas.igapo-das-memorias',
  'stage.aguas.coracao-corrompido',
  'level_08_paradiso',
  'stage.corrupted.minas',
  'stage.final.palacio-do-credor',
] as const);

const MAIN_CAMPAIGN_EXIT_IDS = Object.freeze([
  'exit.raiz-do-mundo.to-igapo',
  'exit.aguas.igapo.enter-corrupted-heart',
  'exit.aguas.coracao-corrompido.to-veiled-gardens',
  'exit.floresta.flores-veladas.to-corrupted-mines',
  'exit.corrupted.minas.to-palacio',
  'exit.final.palacio-do-credor.complete',
] as const);
const BIOME_IDS: readonly BiomeId[] = Object.freeze([
  'cathedral', 'inferno', 'celestial', 'streets', 'ruins',
  'garden', 'crypt', 'clocktower', 'colosseum', 'void',
]);

function isBiomeId(value: string | undefined): value is BiomeId {
  return value !== undefined && BIOME_IDS.some(biome => biome === value);
}

export type MainCampaignGraphResult =
  | { readonly ok: true; readonly value: CampaignGraph }
  | {
      readonly ok: false;
      readonly code: 'stage-missing' | 'stage-catalog-missing' | 'exit-mismatch' | 'graph-invalid';
      readonly message: string;
      readonly stageId?: string;
    };

function hash(value: string): string {
  let result = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 0x01000193);
  }
  return (result >>> 0).toString(16).padStart(8, '0');
}

export function createMainCampaignGraph(
  registry: StageRegistry,
  catalog: StageCatalogService,
  runId: string,
  runSeed: string,
): MainCampaignGraphResult {
  const stages = MAIN_CAMPAIGN_STAGE_IDS.map((stageId, index) => {
    const module = registry.get(stageId);
    const catalogEntry = catalog.get(stageId);
    if (!module) return {
      ok: false as const,
      code: 'stage-missing' as const,
      message: `Main campaign stage is not registered: ${stageId}.`,
      stageId,
    };
    if (!catalogEntry) return {
      ok: false as const,
      code: 'stage-catalog-missing' as const,
      message: `Main campaign stage is absent from the stage catalog: ${stageId}.`,
      stageId,
    };
    const biomeId = catalogEntry.biomeIds[0];
    if (!isBiomeId(biomeId)) return {
      ok: false as const,
      code: 'stage-catalog-missing' as const,
      message: `Main campaign stage has no supported biome: ${stageId}.`,
      stageId,
    };
    const exit = module.manifest.exits.find(item => item.id === MAIN_CAMPAIGN_EXIT_IDS[index]);
    const nextStageId = MAIN_CAMPAIGN_STAGE_IDS[index + 1] ?? 'campaign.complete';
    if (!exit || exit.targetStageId !== nextStageId) return {
      ok: false as const,
      code: 'exit-mismatch' as const,
      message: `Exit ${MAIN_CAMPAIGN_EXIT_IDS[index]} must target ${nextStageId}.`,
      stageId,
    };
    return {
      ok: true as const,
      stageId,
      revision: module.manifest.revision,
      exitId: exit.id,
      biomeId,
      difficulty: catalogEntry.difficulty?.minimum ?? 1,
      maximumPhysicalExits: module.manifest.campaignCatalog?.maximumPhysicalExits ?? 1,
    };
  });
  const unavailable = stages.find(stage => !stage.ok);
  if (unavailable && !unavailable.ok) return unavailable;
  const definitions = stages as readonly Extract<(typeof stages)[number], { readonly ok: true }>[];
  const nodes = definitions.map((stage, index) => {
    const depth = index as 0 | 1 | 2 | 3 | 4 | 5;
    const actOrdinal = Math.floor(index / 2) + 1;
    const actId = `act.main-six.${actOrdinal}`;
    const milestone = index % 2 === 1;
    const beatId = `beat.main-six.act-${actOrdinal}.complete`;
    return Object.freeze({
      id: `node.main-six.${index + 1}.${runId}`,
      slotId: `slot.main-six.${index + 1}`,
      templateId: `template.main-six.${stage.stageId.replace(/[^a-z0-9]+/g, '-')}`,
      templateRevision: stage.revision,
      stageId: stage.stageId,
      stageSeed: `${runSeed}.${index + 1}.${stage.stageId}`,
      actId,
      depth,
      branchId: 'main' as const,
      kind: milestone ? 'milestone' as const : 'intermediate' as const,
      biomeId: stage.biomeId,
      difficulty: stage.difficulty,
      providesBeatIds: Object.freeze(milestone ? [beatId] : []),
      maximumPhysicalExits: stage.maximumPhysicalExits,
    });
  });
  const acts = [1, 2, 3].map(ordinal => {
    const milestoneNode = nodes[ordinal * 2 - 1];
    const beatId = `beat.main-six.act-${ordinal}.complete`;
    return Object.freeze({
      id: `act.main-six.${ordinal}`,
      ordinal: ordinal as 1 | 2 | 3,
      depthRange: Object.freeze([ordinal * 2 - 2, ordinal * 2 - 1]) as readonly [number, number],
      milestoneNodeId: milestoneNode.id,
      requiredBeatIds: Object.freeze([beatId]),
    });
  });
  const edges = nodes.map((source, index) => {
    const target = nodes[index + 1];
    return Object.freeze({
      id: `edge.main-six.${index + 1}.${runId}`,
      sourceNodeId: source.id,
      targetNodeId: target?.id ?? 'campaign.complete',
      exitSlotId: definitions[index].exitId,
      physicalExitId: `physical.main-six.${index + 1}.${runId}`,
      kind: 'forward' as const,
      traversalLimit: 1 as const,
    });
  });
  const graph: CampaignGraph = Object.freeze({
    schemaVersion: 1,
    generatorVersion: 1,
    topologyId: CAMPAIGN_MAIN_SIX_TOPOLOGY_ID,
    id: `graph.main-six.${hash(runId)}`,
    campaignId: MAIN_CAMPAIGN_ID,
    campaignRevision: MAIN_CAMPAIGN_REVISION,
    catalogRevision: 1,
    runId,
    runSeed,
    generationContextDigest: `main-six.${hash(`${runId}|${runSeed}|${definitions.map(stage =>
      `${stage.stageId}@${stage.revision}`).join('|')}`)}`,
    entryNodeId: nodes[0].id,
    acts: Object.freeze(acts),
    nodes: Object.freeze(nodes),
    edges: Object.freeze(edges),
    mandatoryBeatIds: Object.freeze(acts.map(act => act.requiredBeatIds[0])),
  });
  const diagnostics = new CampaignGraphValidator().validate(graph);
  if (diagnostics.length > 0) return {
    ok: false,
    code: 'graph-invalid',
    message: diagnostics.map(item => item.message).join(' '),
  };
  return Object.freeze({ ok: true, value: graph });
}
