/** @jest-environment jsdom */
import { GameSessionService } from '../application/stages';
import { LEVEL_05_CLOCKTOWER } from '../data/LevelData';
import { composeClocktowerDecorations } from '../data/ClocktowerEnvironment';
import {
  createAmbientAnimationController,
  type AmbientAnimationTarget,
} from '../presentation/stages/AmbientAnimations';
import {
  CampaignGraphGenerator,
  LEGACY_RESOLVED_STAGE_PRESENTATION,
  StageVisualRegistry,
} from '../stages';
import type { ResolvedStageAmbientAnimation } from '../stages/contracts';
import { WorldLabDataService } from '../devtools/world-lab';
import { WORLD_LAB_FIXTURE_CATALOG } from '../devtools/world-lab/fixtures/fixtureCatalog';
import { renderStageInspector } from '../devtools/world-lab/ui/StageInspectorView';

const target = (): AmbientAnimationTarget => ({ x: 10, y: 20, rotation: 0.5, alpha: 0.8 });

const animation = (overrides: Partial<ResolvedStageAmbientAnimation>): ResolvedStageAmbientAnimation => ({
  id: 'animation.test', kind: 'rotate', decorationId: 'clocktower.giant_gear',
  periodMs: 1000, amplitude: 360, ...overrides,
});

describe('Clocktower environment, ambient animations and World Lab', () => {
  it('composes clocktower sectors clear of actors and preserves adversaries', () => {
    const service = new GameSessionService();
    const result = service.startIndividualStage(LEVEL_05_CLOCKTOWER.id);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const { level, presentation } = result.value.loadedStage;
    expect(presentation?.themeId).toBe('theme.clocktower.gears');
    expect(presentation?.enemySprites).toEqual(LEGACY_RESOLVED_STAGE_PRESENTATION.enemySprites);
    expect(level.tileMap).toEqual(LEVEL_05_CLOCKTOWER.tileMap);
    expect(level.enemies).toEqual(LEVEL_05_CLOCKTOWER.enemies);
    expect(level.waves).toEqual(LEVEL_05_CLOCKTOWER.waves);
    expect(level.items).toEqual(LEVEL_05_CLOCKTOWER.items);
    expect(level.music).toBe('ost_clocktower');

    const additions = LEVEL_05_CLOCKTOWER.decorations.filter(prop =>
      prop.type === 'clocktower.escape_wheel' || prop.type === 'clocktower.counterweight' ||
      prop.type === 'clocktower.brass_valve');
    expect(additions).toHaveLength(12);
    const authored = LEVEL_05_CLOCKTOWER.decorations.filter(prop => !additions.includes(prop));
    expect(authored).toHaveLength(18);

    const actors = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
    const reserved = [...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items];
    for (const prop of additions) {
      expect(level.tileMap[prop.y][prop.x]).toBe(0);
      expect(reserved.some(point => point.x === prop.x && point.y === prop.y)).toBe(false);
      expect(authored.some(point => point.x === prop.x && point.y === prop.y)).toBe(false);
    }
    for (const { type } of level.decorations) {
      expect(presentation?.decorations[type]?.textureKey).toBe('clocktower_brass');
    }
    expect(composeClocktowerDecorations({
      ...LEVEL_05_CLOCKTOWER,
      decorations: authored.map(item => ({ ...item, type: item.type.replace(/^clocktower\./, '') })),
    })).toEqual(LEVEL_05_CLOCKTOWER.decorations);
  });

  it('resolves the authored animation set and rejects invalid configurations', () => {
    const service = new GameSessionService();
    const manifest = service.registry.get(LEVEL_05_CLOCKTOWER.id)!.manifest;
    const chapter = service.registry.getChapter(manifest.chapterId)!;
    const registry = new StageVisualRegistry();
    registry.registerChapter(chapter);
    const valid = registry.validateManifest(manifest);
    expect(valid.filter(item => item.severity === 'error')).toEqual([]);
    const resolved = registry.resolve(manifest, LEVEL_05_CLOCKTOWER, []);
    expect(resolved.ok).toBe(true);
    if (!resolved.ok) return;
    expect(resolved.value.animations).toHaveLength(10);
    expect(resolved.value.animations?.map(item => item.kind)).toEqual(expect.arrayContaining([
      'rotate', 'swing', 'bob', 'flicker',
    ]));

    const invalid = registry.validateManifest({
      ...manifest,
      presentation: {
        ...manifest.presentation!,
        animations: [
          animation({ id: 'animation.bad.decoration', decorationId: 'clocktower.missing' }),
          animation({ id: 'animation.bad.period', periodMs: 100 }),
          animation({ id: 'animation.bad.amplitude', amplitude: 900 }),
          animation({ id: 'animation.bad.phase', phase: 2 }),
          animation({ id: 'animation.bad.sync', syncGroup: 'Bad Group' }),
          animation({ id: 'animation.duplicate' }),
          animation({ id: 'animation.duplicate' }),
          ...Array.from({ length: 42 }, (_, index) => animation({ id: `animation.bulk.${index}` })),
        ],
      },
    });
    expect(invalid.map(item => item.code)).toEqual(expect.arrayContaining([
      'stage.visual.animation.budget-invalid',
      'stage.visual.animation.decoration-unknown',
      'stage.visual.animation.period-invalid',
      'stage.visual.animation.amplitude-invalid',
      'stage.visual.animation.phase-invalid',
      'stage.visual.animation.sync-group-invalid',
      'stage.visual.animation.id-duplicate',
    ]));
  });

  it('drives deterministic poses and restores base state on dispose', () => {
    const rotateTarget = target();
    const rotate = createAmbientAnimationController(
      [animation({ kind: 'rotate', amplitude: 360, periodMs: 1000 })],
      new Map([['clocktower.giant_gear', [rotateTarget]]]),
    )!;
    rotate.applyAt(500);
    expect(rotateTarget.rotation).toBeCloseTo(0.5 + Math.PI, 10);
    rotate.applyAt(1000);
    expect(rotateTarget.rotation).toBeCloseTo(0.5, 10);

    const swingTarget = target();
    const swing = createAmbientAnimationController(
      [animation({ kind: 'swing', amplitude: 90, periodMs: 1000 })],
      new Map([['clocktower.giant_gear', [swingTarget]]]),
    )!;
    swing.applyAt(250);
    expect(swingTarget.rotation).toBeCloseTo(0.5 + Math.PI / 2, 10);

    const bobTarget = target();
    const bob = createAmbientAnimationController(
      [animation({ kind: 'bob', amplitude: 10, periodMs: 1000 })],
      new Map([['clocktower.giant_gear', [bobTarget]]]),
    )!;
    bob.applyAt(250);
    expect(bobTarget.y).toBeCloseTo(30, 10);

    const flickerTarget = target();
    const flicker = createAmbientAnimationController(
      [animation({ kind: 'flicker', amplitude: 0.5, periodMs: 1000 })],
      new Map([['clocktower.giant_gear', [flickerTarget]]]),
    )!;
    flicker.applyAt(0);
    expect(flickerTarget.alpha).toBeCloseTo(0.8, 10);
    flicker.applyAt(500);
    expect(flickerTarget.alpha).toBeCloseTo(0.4, 10);

    expect(bob.applyAt(Number.NaN)).toBe(0);
    expect(bob.activeCount).toBe(1);
    expect(bob.targetCount).toBe(1);
    bob.dispose();
    expect(bob.disposed).toBe(true);
    expect(bob.activeCount).toBe(0);
    expect(bobTarget.y).toBe(20);
    expect(bobTarget.rotation).toBe(0.5);
    expect(bobTarget.alpha).toBe(0.8);
  });

  it('projects animations and animated decoration markers in World Lab', () => {
    const service = new GameSessionService();
    const generated = new CampaignGraphGenerator().generate({
      campaignId: 'world-lab.clocktower',
      campaignRevision: 1,
      catalogRevision: 1,
      runId: 'world-lab.clocktower.run',
      runSeed: 'world-lab.clocktower.seed',
      templates: WORLD_LAB_FIXTURE_CATALOG,
      context: { flags: {}, completedEventIds: [], revealedBeatIds: [] },
    });
    if (!generated.ok) throw generated.error;
    const anchor = generated.value.nodes[0];
    const graph = {
      ...generated.value,
      nodes: generated.value.nodes.map(node => node.id === anchor.id
        ? { ...node, stageId: LEVEL_05_CLOCKTOWER.id }
        : node),
    };
    const projected = new WorldLabDataService({ registry: service.registry })
      .generateGraph('world-lab.clocktower.seed', graph);
    if (!projected.ok) throw projected.error;
    const stage = projected.value.stages.find(item => item.nodeId === anchor.id)!;
    expect(stage.visualPresentation?.animations).toHaveLength(10);
    expect(stage.visualPresentation?.animations).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: 'animation.clocktower.pendulum', kind: 'swing' }),
      expect.objectContaining({ id: 'animation.clocktower.giant-gear-west', kind: 'rotate' }),
    ]));

    const expectedMarkers = (stage.visualPresentation?.animations ?? []).flatMap(item =>
      LEVEL_05_CLOCKTOWER.decorations.filter(prop => prop.type === item.decorationId));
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
    expect(root.textContent).toContain('rotate:animation.clocktower.giant-gear-west');
    expect(root.querySelectorAll('.wl-marker--decoration-animation').length).toBeGreaterThan(0);
  });
});
