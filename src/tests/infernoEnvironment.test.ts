/** @jest-environment jsdom */
import { GameSessionService } from '../application/stages';
import { LEVEL_06_INFERNO } from '../data/LevelData';
import { composeInfernoDecorations } from '../data/InfernoEnvironment';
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

const target = (): AmbientAnimationTarget => ({ x: 10, y: 20, rotation: 0, alpha: 1 });

describe('Inferno environment, lava effects and World Lab', () => {
  it('composes inferno sectors clear of actors and preserves adversaries', () => {
    const service = new GameSessionService();
    const result = service.startIndividualStage(LEVEL_06_INFERNO.id);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const { level, presentation } = result.value.loadedStage;
    expect(presentation?.themeId).toBe('theme.inferno.chasm');
    expect(presentation?.enemySprites).toEqual(LEGACY_RESOLVED_STAGE_PRESENTATION.enemySprites);
    expect(level.tileMap).toEqual(LEVEL_06_INFERNO.tileMap);
    expect(level.enemies).toEqual(LEVEL_06_INFERNO.enemies);
    expect(level.waves).toEqual(LEVEL_06_INFERNO.waves);
    expect(level.items).toEqual(LEVEL_06_INFERNO.items);
    expect(level.music).toBe('ost_inferno');

    const additions = LEVEL_06_INFERNO.decorations.filter(prop =>
      prop.type === 'inferno.magma_vent' || prop.type === 'inferno.obsidian_spire' ||
      prop.type === 'inferno.ember_brazier' || prop.type === 'inferno.lava_fall' ||
      prop.type === 'inferno.cracked_slab');
    expect(additions).toHaveLength(12);
    const authored = LEVEL_06_INFERNO.decorations.filter(prop => !additions.includes(prop));
    expect(authored).toHaveLength(19);

    const actors = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
    const reserved = [...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items];
    for (const prop of additions) {
      expect(level.tileMap[prop.y][prop.x]).toBe(0);
      expect(reserved.some(point => point.x === prop.x && point.y === prop.y)).toBe(false);
      expect(authored.some(point => point.x === prop.x && point.y === prop.y)).toBe(false);
    }
    for (const { type } of level.decorations) {
      expect(presentation?.decorations[type]?.textureKey).toBe('inferno_obsidian');
    }
    expect(composeInfernoDecorations({
      ...LEVEL_06_INFERNO,
      decorations: authored.map(item => ({ ...item, type: item.type.replace(/^inferno\./, '') })),
    })).toEqual(LEVEL_06_INFERNO.decorations);
  });

  it('resolves animations and validates lava and ember effects', () => {
    const service = new GameSessionService();
    const manifest = service.registry.get(LEVEL_06_INFERNO.id)!.manifest;
    const chapter = service.registry.getChapter(manifest.chapterId)!;
    const registry = new StageVisualRegistry();
    registry.registerChapter(chapter);
    const valid = registry.validateManifest(manifest);
    expect(valid.filter(item => item.severity === 'error')).toEqual([]);
    const resolved = registry.resolve(manifest, LEVEL_06_INFERNO, []);
    expect(resolved.ok).toBe(true);
    if (!resolved.ok) return;
    expect(resolved.value.animations).toHaveLength(8);
    expect(resolved.value.animations?.map(item => item.kind)).toEqual(expect.arrayContaining([
      'flicker', 'swing', 'bob',
    ]));
    expect(resolved.value.effects.map(item => item.kind)).toEqual(expect.arrayContaining([
      'lava-bubbles', 'ember-rise', 'local-light', 'pulse', 'mist',
    ]));

    const base = { color: 0xff8a1c, alpha: 0.4, depth: 3.2, durationMs: 2400 } as const;
    const invalid = registry.validateManifest({
      ...manifest,
      presentation: {
        ...manifest.presentation!,
        effects: [
          { ...base, id: 'effect.bad.bubbles', kind: 'lava-bubbles', count: 0 },
          { ...base, id: 'effect.bad.embers', kind: 'ember-rise', x: 1, y: 1, width: 0, height: 2, count: 2 },
          { ...base, id: 'effect.bad.embers-count', kind: 'ember-rise', x: 1, y: 1, width: 2, height: 2, count: 0 },
        ],
      },
    });
    expect(invalid.map(item => item.code)).toEqual(expect.arrayContaining([
      'stage.visual.effect.count-invalid',
      'stage.visual.effect.area-invalid',
    ]));
  });

  it('drives the authored animation set with the shared controller', () => {
    const service = new GameSessionService();
    const manifest = service.registry.get(LEVEL_06_INFERNO.id)!.manifest;
    const chapter = service.registry.getChapter(manifest.chapterId)!;
    const registry = new StageVisualRegistry();
    registry.registerChapter(chapter);
    const resolved = registry.resolve(manifest, LEVEL_06_INFERNO, []);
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

  it('projects lava effects and animated decorations in World Lab', () => {
    const service = new GameSessionService();
    const generated = new CampaignGraphGenerator().generate({
      campaignId: 'world-lab.inferno',
      campaignRevision: 1,
      catalogRevision: 1,
      runId: 'world-lab.inferno.run',
      runSeed: 'world-lab.inferno.seed',
      templates: WORLD_LAB_FIXTURE_CATALOG,
      context: { flags: {}, completedEventIds: [], revealedBeatIds: [] },
    });
    if (!generated.ok) throw generated.error;
    const anchor = generated.value.nodes[0];
    const graph = {
      ...generated.value,
      nodes: generated.value.nodes.map(node => node.id === anchor.id
        ? { ...node, stageId: LEVEL_06_INFERNO.id }
        : node),
    };
    const projected = new WorldLabDataService({ registry: service.registry })
      .generateGraph('world-lab.inferno.seed', graph);
    if (!projected.ok) throw projected.error;
    const stage = projected.value.stages.find(item => item.nodeId === anchor.id)!;
    expect(stage.visualPresentation?.animations).toHaveLength(8);
    expect(stage.visualPresentation?.effects?.map(effect => effect.kind)).toEqual(expect.arrayContaining([
      'lava-bubbles', 'ember-rise',
    ]));

    const expectedMarkers = (stage.visualPresentation?.animations ?? []).flatMap(item =>
      LEVEL_06_INFERNO.decorations.filter(prop => prop.type === item.decorationId));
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
    expect(root.textContent).toContain('lava-bubbles:effect.inferno.lava-bubbles');
    expect(root.textContent).toContain('ember-rise:effect.inferno.ember-rise');
    expect(root.querySelectorAll('.wl-marker--decoration-animation').length).toBeGreaterThan(0);
  });
});
