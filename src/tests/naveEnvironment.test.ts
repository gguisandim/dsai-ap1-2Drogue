import type Phaser from 'phaser';
import { GameSessionService } from '../application/stages';
import { LEVEL_02_NAVE } from '../data/LevelData';
import { LEGACY_RESOLVED_STAGE_PRESENTATION, StageVisualRegistry } from '../stages';
import { manageAmbientEffects, selectAmbientEffects } from '../presentation/stages/AmbientEffects';

describe('Nave environment', () => {
  it('gives visible effects priority in author order and respects the active budget', () => {
    const bounds = [
      { left: -50, right: -1, top: 10, bottom: 15 },
      { left: 5, right: 15, top: 5, bottom: 15 },
      { left: 10, right: 20, top: 10, bottom: 20 },
    ];
    const view = { left: 0, right: 20, top: 0, bottom: 20 };
    expect(selectAmbientEffects(bounds, view, 1)).toEqual([1]);
    expect(selectAmbientEffects(bounds, view, 2)).toEqual([1, 2]);
  });

  it('pauses culled effects, resumes them on return and detaches the update listener', () => {
    let x = 500;
    const object = {
      visible: true,
      getBounds: () => ({ left: x, right: x + 20, top: 0, bottom: 20 }),
      setVisible: jest.fn((value: boolean) => { object.visible = value; }),
      once: jest.fn(),
    };
    const tween = { pause: jest.fn(), resume: jest.fn() };
    const events = { on: jest.fn(), off: jest.fn() };
    const scene = {
      events,
      cameras: { main: { worldView: { left: 0, right: 100, top: 0, bottom: 100, width: 100, height: 100 } } },
      tweens: { getTweensOf: () => [tween] },
    };
    manageAmbientEffects(scene as unknown as Phaser.Scene, [object as unknown as Phaser.GameObjects.Image], 1);
    const update = events.on.mock.calls[0][1];
    update(100);
    expect(object.visible).toBe(false);
    expect(tween.pause).toHaveBeenCalledTimes(1);
    x = 50;
    update(200);
    expect(object.visible).toBe(true);
    expect(tween.resume).toHaveBeenCalledTimes(1);
    object.once.mock.calls[0][1]();
    expect(events.off).toHaveBeenCalledWith('update', update);
  });

  it('loads the Nave after the Vestibule and retains every original enemy presentation', () => {
    const service = new GameSessionService();
    const entries = [...(service.catalog?.list() ?? [])].sort((left, right) =>
      left.chapterId.localeCompare(right.chapterId) || left.stageId.localeCompare(right.stageId));
    const index = entries.findIndex(entry => entry.stageId === 'level_01_vestibule');
    expect(index).toBeGreaterThanOrEqual(0);
    expect(entries[index + 1].stageId).toBe(LEVEL_02_NAVE.id);
    const result = service.startIndividualStage(LEVEL_02_NAVE.id);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const { level, presentation } = result.value.loadedStage;
    expect(presentation?.themeId).toBe('theme.nave.sanctuary');
    expect(presentation?.enemySprites).toEqual(LEGACY_RESOLVED_STAGE_PRESENTATION.enemySprites);
    expect(presentation?.ambientBudget).toBe(24);
    expect(presentation?.effects.filter(({ falloff }) => falloff)).toHaveLength(6);
    expect(level.tileMap).toEqual(LEVEL_02_NAVE.tileMap);
    expect(level.enemies).toEqual(LEVEL_02_NAVE.enemies);
    expect(level.waves).toEqual(LEVEL_02_NAVE.waves);
    for (const { type } of level.decorations) expect(presentation?.decorations[type]).toBeDefined();
    expect(service.registry.get('level_03_vigrid_streets')?.manifest.presentation?.enemySprites).toBeUndefined();
  });

  it('rejects undefined gradient semantics and out-of-range budgets', () => {
    const service = new GameSessionService();
    const manifest = service.registry.get(LEVEL_02_NAVE.id)!.manifest;
    const presentation = manifest.presentation!;
    const registry = new StageVisualRegistry();
    registry.registerChapter(service.registry.getChapter(manifest.chapterId)!);
    const [light] = presentation.effects!;
    const diagnostics = registry.validateManifest(manifest, [], {
      ...presentation,
      ambientBudget: 65,
      effects: [{ ...light, amplitude: 0.8 }],
    });
    expect(diagnostics.map(item => item.code)).toEqual(expect.arrayContaining([
      'stage.visual.effect.budget-invalid',
      'stage.visual.effect.falloff-invalid',
    ]));
  });
});
