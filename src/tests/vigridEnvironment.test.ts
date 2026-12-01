import { GameSessionService } from '../application/stages';
import { LEVEL_03_VIGRID_STREETS } from '../data/LevelData';
import { LEGACY_RESOLVED_STAGE_PRESENTATION } from '../stages';
import { isOccluding, stepOcclusion } from '../presentation/stages/ForegroundOcclusion';

describe('Vigrid environment', () => {
  it('fades only a facade intersecting a subject behind its foot, with gradual recovery', () => {
    const bounds = { left: 0, right: 60, top: 0, bottom: 66 };
    expect(isOccluding(bounds, 55, { x: 10, y: 25, depth: 5 })).toBe(true);
    expect(isOccluding(bounds, 55, { x: 10, y: 56, depth: 5 })).toBe(false);
    expect(isOccluding(bounds, 55, { x: 61, y: 25, depth: 5 })).toBe(false);
    expect(stepOcclusion(1, 0, 40, 160)).toBe(0.75);
    expect(stepOcclusion(0.75, 0, 160, 160)).toBe(0);
    expect(stepOcclusion(0, 1, 80, 160)).toBe(0.5);
    expect(stepOcclusion(0.5, 1, 160, 160)).toBe(1);
  });

  it('loads the market, retains original adversaries and restricts facades to walls', () => {
    const result = new GameSessionService().startIndividualStage(LEVEL_03_VIGRID_STREETS.id);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const { level, presentation } = result.value.loadedStage;
    expect(presentation?.themeId).toBe('theme.vigrid.market');
    expect(presentation?.enemySprites).toEqual(LEGACY_RESOLVED_STAGE_PRESENTATION.enemySprites);
    expect(level.tileMap).toEqual(LEVEL_03_VIGRID_STREETS.tileMap);
    expect(level.enemies).toEqual(LEVEL_03_VIGRID_STREETS.enemies);
    expect(level.waves).toEqual(LEVEL_03_VIGRID_STREETS.waves);
    expect(presentation?.decorations['vigrid.facade']?.occlusion).toEqual({ minimumAlpha: 0.28, fadeMs: 160 });
    const facades = level.decorations.filter(prop => prop.type === 'vigrid.facade');
    expect(facades).toHaveLength(4);
    facades.forEach(({ x, y }) => expect(level.tileMap[y][x]).toBe(1));
    for (const { type } of level.decorations) expect(presentation?.decorations[type]).toBeDefined();
  });
});
