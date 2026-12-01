import { CORRIDOR_LEVEL } from '../../data/CorridorLevelData';
import {
  ALL_LEVELS, LEVEL_01_VESTIBULE, LEVEL_02_NAVE, LEVEL_03_VIGRID_STREETS, LEVEL_04_COLOSSEUM,
  LEVEL_05_CLOCKTOWER, LEVEL_06_INFERNO, LEVEL_07_WITCHES_CRYPT, LEVEL_09_LIMBO,
  LEVEL_10_ITHAVOLL, LevelDefinition,
} from '../../data/LevelData';
import { VERSE_SECTIONS } from '../../data/VerseLevelData';
import type { ChapterId, ChapterManifest, StageId, StageModule, StagePresentationDefinition } from '../contracts';
import { StageRegistry } from '../runtime/StageRegistry';
import { StageVisualRegistry } from '../runtime/StageVisualRegistry';
import { ATRIUM_VISUALS } from './AtriumPresentation';
import { GALLERY_VISUALS } from './GalleryPresentation';
import { SANCTUARY_VISUALS } from './SanctuaryPresentation';
import { PASSAGE_PRESENTATION, PASSAGE_VISUAL_RESOURCES } from './PassagePresentation';
import { VESTIBULE_PRESENTATION, VESTIBULE_VISUAL_RESOURCES } from './VestibulePresentation';
import { NAVE_PRESENTATION, NAVE_VISUAL_RESOURCES } from './NavePresentation';
import { VIGRID_PRESENTATION, VIGRID_VISUAL_RESOURCES } from './VigridPresentation';
import { COLOSSEUM_PRESENTATION, COLOSSEUM_VISUAL_RESOURCES } from './ColosseumPresentation';
import { CLOCKTOWER_PRESENTATION, CLOCKTOWER_VISUAL_RESOURCES } from './ClocktowerPresentation';
import { INFERNO_PRESENTATION, INFERNO_VISUAL_RESOURCES } from './InfernoPresentation';
import { CRYPT_PRESENTATION, CRYPT_VISUAL_RESOURCES } from './CryptPresentation';
import { LIMBO_PRESENTATION, LIMBO_VISUAL_RESOURCES } from './LimboPresentation';
import { ITHAVOLL_PRESENTATION, ITHAVOLL_VISUAL_RESOURCES } from './IthavollPresentation';

interface LegacyChapterRegistration {
  readonly chapter: ChapterManifest;
  readonly stages: readonly StageModule[];
}

interface LegacyChapterDefinition {
  readonly id: ChapterId;
  readonly title: string;
  readonly levels: readonly LevelDefinition[];
  readonly visualResources?: ChapterManifest['visualResources'];
}

/** IDs whose canonical module is now owned by an authored campaign chapter. */
export const MIGRATED_LEGACY_STAGE_IDS = Object.freeze(['level_08_paradiso']);
const migratedLegacyStageIds = new Set<string>(MIGRATED_LEGACY_STAGE_IDS);
const UNMIGRATED_LEGACY_LEVELS = ALL_LEVELS.filter(level => !migratedLegacyStageIds.has(level.id));
const LEGACY_LEVEL_VISUAL_PACKS = [
  VESTIBULE_VISUAL_RESOURCES, NAVE_VISUAL_RESOURCES, VIGRID_VISUAL_RESOURCES,
  COLOSSEUM_VISUAL_RESOURCES, CLOCKTOWER_VISUAL_RESOURCES, INFERNO_VISUAL_RESOURCES,
  CRYPT_VISUAL_RESOURCES, LIMBO_VISUAL_RESOURCES, ITHAVOLL_VISUAL_RESOURCES,
];
const LEGACY_LEVEL_VISUAL_RESOURCES = {
  textures: LEGACY_LEVEL_VISUAL_PACKS.flatMap(pack => pack.textures),
  tilesets: LEGACY_LEVEL_VISUAL_PACKS.flatMap(pack => pack.tilesets),
  themes: LEGACY_LEVEL_VISUAL_PACKS.flatMap(pack => pack.themes),
  decorations: LEGACY_LEVEL_VISUAL_PACKS.flatMap(pack => pack.decorations ?? []),
  environments: LEGACY_LEVEL_VISUAL_PACKS.flatMap(pack => pack.environments ?? []),
  sounds: LEGACY_LEVEL_VISUAL_PACKS.flatMap(pack => pack.sounds ?? []),
  audioProfiles: LEGACY_LEVEL_VISUAL_PACKS.flatMap(pack => pack.audioProfiles ?? []),
};

const VERSE_VISUAL_PACKS = [ATRIUM_VISUALS.resources, GALLERY_VISUALS.resources, SANCTUARY_VISUALS.resources];
const VERSE_VISUAL_RESOURCES = {
  textures: VERSE_VISUAL_PACKS.flatMap(pack => pack.textures),
  tilesets: VERSE_VISUAL_PACKS.flatMap(pack => pack.tilesets),
  themes: VERSE_VISUAL_PACKS.flatMap(pack => pack.themes),
  decorations: VERSE_VISUAL_PACKS.flatMap(pack => pack.decorations ?? []),
  environments: VERSE_VISUAL_PACKS.flatMap(pack => pack.environments ?? []),
};

const LEGACY_CHAPTER_DEFINITIONS: readonly LegacyChapterDefinition[] = [
  { id: 'legacy.verse', title: 'Legacy Verse Sections', levels: VERSE_SECTIONS, visualResources: VERSE_VISUAL_RESOURCES },
  { id: 'legacy.levels', title: 'Legacy Authored Levels', levels: UNMIGRATED_LEGACY_LEVELS, visualResources: LEGACY_LEVEL_VISUAL_RESOURCES },
  { id: 'legacy.corridor', title: 'Legacy Forgotten Passage', levels: [CORRIDOR_LEVEL], visualResources: PASSAGE_VISUAL_RESOURCES },
];

const LEGACY_PRESENTATIONS = new Map<string, StagePresentationDefinition>([
  [CORRIDOR_LEVEL.id, PASSAGE_PRESENTATION],
  [LEVEL_01_VESTIBULE.id, VESTIBULE_PRESENTATION],
  [LEVEL_02_NAVE.id, NAVE_PRESENTATION],
  [LEVEL_03_VIGRID_STREETS.id, VIGRID_PRESENTATION],
  [LEVEL_04_COLOSSEUM.id, COLOSSEUM_PRESENTATION],
  [LEVEL_05_CLOCKTOWER.id, CLOCKTOWER_PRESENTATION],
  [LEVEL_06_INFERNO.id, INFERNO_PRESENTATION],
  [LEVEL_07_WITCHES_CRYPT.id, CRYPT_PRESENTATION],
  [LEVEL_09_LIMBO.id, LIMBO_PRESENTATION],
  [LEVEL_10_ITHAVOLL.id, ITHAVOLL_PRESENTATION],
  ['verse_01_atrium', ATRIUM_VISUALS.presentation],
  ['verse_02_galeria', GALLERY_VISUALS.presentation],
  ['verse_03_santuario', SANCTUARY_VISUALS.presentation],
]);

export function createLegacyStageModule(
  level: LevelDefinition,
  chapterId: ChapterId,
  order: number,
  targetStageId: StageId | 'campaign.complete',
): StageModule {
  const presentation = LEGACY_PRESENTATIONS.get(level.id);
  return {
    manifest: {
      schemaVersion: 1,
      id: level.id,
      revision: 1,
      chapterId,
      order,
      title: level.name,
      summary: level.description,
      layout: { kind: 'legacy', levelId: level.id },
      exits: [{
        id: 'legacy.next',
        anchor: { kind: 'map-exit' },
        targetStageId,
      }],
      tags: ['legacy'],
      ...(presentation ? { presentation } : {}),
    },
  };
}

function createLegacyChapterRegistration(definition: LegacyChapterDefinition): LegacyChapterRegistration {
  const stageIds = definition.levels.map(level => level.id);
  const stages = definition.levels.map((level, index) => createLegacyStageModule(
    level,
    definition.id,
    index,
    stageIds[index + 1] ?? 'campaign.complete',
  ));
  return {
    chapter: {
      schemaVersion: 1,
      id: definition.id,
      revision: 1,
      title: definition.title,
      stageIds,
      entryStageId: stageIds[0],
      ...(definition.visualResources ? { visualResources: definition.visualResources } : {}),
      tags: ['legacy'],
    },
    stages,
  };
}

export function registerLegacyStages(registry: StageRegistry): void {
  LEGACY_CHAPTER_DEFINITIONS
    .map(createLegacyChapterRegistration)
    .forEach(({ chapter, stages }) => registry.registerChapter(chapter, stages));
}

export function resolveLegacyVersePresentation(level: LevelDefinition) {
  const verse = LEGACY_CHAPTER_DEFINITIONS.find(definition => definition.id === 'legacy.verse');
  if (!verse || !LEGACY_PRESENTATIONS.has(level.id)) return undefined;
  const registration = createLegacyChapterRegistration(verse);
  const module = registration.stages.find(stage => stage.manifest.id === level.id);
  if (!module) return undefined;
  const visuals = new StageVisualRegistry();
  visuals.registerChapter(registration.chapter);
  const result = visuals.resolve(module.manifest, level, []);
  return result.ok ? result.value : undefined;
}
