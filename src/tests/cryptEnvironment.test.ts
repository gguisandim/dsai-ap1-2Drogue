/** @jest-environment jsdom */
import { GameSessionService } from '../application/stages';
import { LEVEL_07_WITCHES_CRYPT } from '../data/LevelData';
import { composeCryptDecorations } from '../data/CryptEnvironment';
import {
  createAmbientAnimationController,
  type AmbientAnimationTarget,
} from '../presentation/stages/AmbientAnimations';
import {
  CampaignGraphGenerator,
  LEGACY_RESOLVED_STAGE_PRESENTATION,
  StageVisualRegistry,
} from '../stages';
import { WorldLabDataService } from '../devtools/world-lab';
import { WORLD_LAB_FIXTURE_CATALOG } from '../devtools/world-lab/fixtures/fixtureCatalog';
import { renderStageInspector } from '../devtools/world-lab/ui/StageInspectorView';

const additionTypes = new Set([
  'crypt.mourning_statue', 'crypt.witch_portrait', 'crypt.memorial_plaque',
  'crypt.thorn_wreath', 'crypt.ossuary_niche', 'crypt.bone_urn', 'crypt.censer',
  'crypt.grave_slab', 'crypt.runestone', 'crypt.spellbook', 'crypt.ritual_dagger',
  'crypt.soul_candle', 'crypt.veil_drape', 'crypt.offering_bowl', 'crypt.candle_cluster',
]);

const target = (): AmbientAnimationTarget => ({ x: 10, y: 20, rotation: 0, alpha: 1 });

describe('Witches Crypt environmental narrative and World Lab', () => {
  it('composes crypt tableaux clear of actors and preserves adversaries', () => {
    const service = new GameSessionService();
    const result = service.startIndividualStage(LEVEL_07_WITCHES_CRYPT.id);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const { level, presentation } = result.value.loadedStage;
    expect(presentation?.themeId).toBe('theme.crypt.mausoleum');
    expect(presentation?.enemySprites).toEqual(LEGACY_RESOLVED_STAGE_PRESENTATION.enemySprites);
    expect(level.tileMap).toEqual(LEVEL_07_WITCHES_CRYPT.tileMap);
    expect(level.enemies).toEqual(LEVEL_07_WITCHES_CRYPT.enemies);
    expect(level.waves).toEqual(LEVEL_07_WITCHES_CRYPT.waves);
    expect(level.items).toEqual(LEVEL_07_WITCHES_CRYPT.items);
    expect(level.music).toBe('ost_crypt');

    const additions = LEVEL_07_WITCHES_CRYPT.decorations.filter(prop => additionTypes.has(prop.type));
    expect(additions).toHaveLength(18);
    const authored = LEVEL_07_WITCHES_CRYPT.decorations.filter(prop => !additionTypes.has(prop.type));
    expect(authored).toHaveLength(20);

    const actors = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
    const reserved = [...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items];
    for (const prop of additions) {
      expect(level.tileMap[prop.y][prop.x]).toBe(0);
      expect(reserved.some(point => point.x === prop.x && point.y === prop.y)).toBe(false);
      expect(authored.some(point => point.x === prop.x && point.y === prop.y)).toBe(false);
    }
    for (const { type } of level.decorations) {
      expect(presentation?.decorations[type]?.textureKey).toBe('crypt_stone');
    }
    expect(composeCryptDecorations({
      ...LEVEL_07_WITCHES_CRYPT,
      decorations: authored.map(item => ({ ...item, type: item.type.replace(/^crypt\./, '') })),
    })).toEqual(LEVEL_07_WITCHES_CRYPT.decorations);
  });

  it('resolves the narrative animations and atmospheric effects', () => {
    const service = new GameSessionService();
    const manifest = service.registry.get(LEVEL_07_WITCHES_CRYPT.id)!.manifest;
    const chapter = service.registry.getChapter(manifest.chapterId)!;
    const registry = new StageVisualRegistry();
    registry.registerChapter(chapter);
    const valid = registry.validateManifest(manifest);
    expect(valid.filter(item => item.severity === 'error')).toEqual([]);
    const resolved = registry.resolve(manifest, LEVEL_07_WITCHES_CRYPT, []);
    expect(resolved.ok).toBe(true);
    if (!resolved.ok) return;
    expect(resolved.value.animations).toHaveLength(11);
    expect(resolved.value.animations?.map(item => item.kind)).toEqual(expect.arrayContaining([
      'flicker', 'swing', 'bob',
    ]));
    expect(resolved.value.effects.map(item => item.kind)).toEqual(expect.arrayContaining([
      'spirits', 'local-light', 'pulse', 'mist', 'fireflies',
    ]));
    expect(resolved.value.effects).toHaveLength(12);
    expect(resolved.value.ambientBudget).toBe(34);
  });

  it('drives the authored animation set with the shared controller', () => {
    const service = new GameSessionService();
    const manifest = service.registry.get(LEVEL_07_WITCHES_CRYPT.id)!.manifest;
    const chapter = service.registry.getChapter(manifest.chapterId)!;
    const registry = new StageVisualRegistry();
    registry.registerChapter(chapter);
    const resolved = registry.resolve(manifest, LEVEL_07_WITCHES_CRYPT, []);
    if (!resolved.ok) throw new Error(resolved.diagnostics.map(item => item.code).join(', '));
    const animations = resolved.value.animations ?? [];
    const targets = new Map<string, AmbientAnimationTarget[]>();
    for (const animation of animations) {
      if (!targets.has(animation.decorationId)) targets.set(animation.decorationId, [target()]);
    }
    const controller = createAmbientAnimationController(animations, targets)!;
    expect(controller.activeCount).toBe(animations.length);
    expect(controller.targetCount).toBe(animations.length);
    expect(controller.applyAt(1250)).toBe(animations.length);
    controller.dispose();
    expect(controller.disposed).toBe(true);
    expect(controller.activeCount).toBe(0);
  });

  it('projects the narrative props and animations in World Lab', () => {
    const service = new GameSessionService();
    const generated = new CampaignGraphGenerator().generate({
      campaignId: 'world-lab.crypt',
      campaignRevision: 1,
      catalogRevision: 1,
      runId: 'world-lab.crypt.run',
      runSeed: 'world-lab.crypt.seed',
      templates: WORLD_LAB_FIXTURE_CATALOG,
      context: { flags: {}, completedEventIds: [], revealedBeatIds: [] },
    });
    if (!generated.ok) throw generated.error;
    const anchor = generated.value.nodes[0];
    const graph = {
      ...generated.value,
      nodes: generated.value.nodes.map(node => node.id === anchor.id
        ? { ...node, stageId: LEVEL_07_WITCHES_CRYPT.id }
        : node),
    };
    const projected = new WorldLabDataService({ registry: service.registry })
      .generateGraph('world-lab.crypt.seed', graph);
    if (!projected.ok) throw projected.error;
    const stage = projected.value.stages.find(item => item.nodeId === anchor.id)!;
    expect(stage.visualPresentation?.animations).toHaveLength(11);
    expect(stage.visualPresentation?.effects?.map(effect => effect.kind)).toEqual(expect.arrayContaining([
      'spirits', 'pulse',
    ]));

    const expectedMarkers = (stage.visualPresentation?.animations ?? []).flatMap(item =>
      LEVEL_07_WITCHES_CRYPT.decorations.filter(prop => prop.type === item.decorationId));
    expect(stage.markers.filter(marker => marker.kind === 'decoration-animation'))
      .toHaveLength(expectedMarkers.length);

    document.body.innerHTML = '<div id="inspector"></div>';
    const root = document.querySelector('#inspector') as HTMLElement;
    renderStageInspector(
      root,
      stage,
      {},
      false,
      true,
      { selectTile: () => undefined, selectPhysicalExit: () => undefined },
      { entities: true, decorations: true, exits: true },
    );
    expect(root.textContent).toContain('Animações ambientais:');
    expect(root.textContent).toContain('spirits:effect.crypt.spirits');
    expect(root.querySelectorAll('.wl-marker--decoration-animation').length).toBeGreaterThan(0);
  });
});
