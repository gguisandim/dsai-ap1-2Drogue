import type { ChapterManifest } from '../../contracts';
import {
  IGAPO_DAS_MEMORIAS_CHAPTER_ID,
  IGAPO_DAS_MEMORIAS_STAGE,
  IGAPO_DAS_MEMORIAS_STAGE_ID,
} from './igapoDasMemorias';
import {
  CORACAO_CORROMPIDO_STAGE,
  CORACAO_CORROMPIDO_STAGE_ID,
} from './coracaoCorrompido';
import { AGUAS_VISUAL_RESOURCES } from './igapoVisuals';

export * from './igapoDasMemorias';
export * from './coracaoCorrompido';
export * from './igapoVisuals';

export const AGUAS_CHAPTER_MANIFEST: ChapterManifest = Object.freeze({
  schemaVersion: 1 as const,
  id: IGAPO_DAS_MEMORIAS_CHAPTER_ID,
  revision: 2,
  title: 'Rota das Águas',
  stageIds: Object.freeze([
    IGAPO_DAS_MEMORIAS_STAGE_ID,
    CORACAO_CORROMPIDO_STAGE_ID,
  ]),
  entryStageId: IGAPO_DAS_MEMORIAS_STAGE_ID,
  visualResources: AGUAS_VISUAL_RESOURCES,
  dependencies: Object.freeze([
    Object.freeze({
      chapterId: 'legacy.verse',
      minimumRevision: 1,
    }),
    Object.freeze({
      chapterId: 'chapter.floresta.flores-veladas',
      minimumRevision: 2,
    }),
  ]),
  capabilities: Object.freeze([
    Object.freeze({
      id: 'navigation.physical-exit', category: 'navigation' as const,
      minimumVersion: 1, requirement: 'required' as const,
    }),
    Object.freeze({
      id: 'narrative.event', category: 'narrative' as const,
      minimumVersion: 1, requirement: 'required' as const,
    }),
  ]),
  tags: Object.freeze(['campaign', 'aguas', 'amazon']),
});

export const AGUAS_CHAPTER_STAGES = Object.freeze([
  IGAPO_DAS_MEMORIAS_STAGE,
  CORACAO_CORROMPIDO_STAGE,
]);

