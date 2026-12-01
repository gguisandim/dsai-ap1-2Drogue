import { GameSessionService } from '../application/stages';
import { LEVEL_09_LIMBO } from '../data/LevelData';
import { LEGACY_RESOLVED_STAGE_PRESENTATION } from '../stages';

describe('Limbo crossing', () => {
  it('keeps hazards and the legacy encounter whilst resolving astral art', () => {
    const result = new GameSessionService().startIndividualStage(LEVEL_09_LIMBO.id);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const { level, presentation } = result.value.loadedStage;
    expect(presentation?.enemySprites).toEqual(LEGACY_RESOLVED_STAGE_PRESENTATION.enemySprites);
    expect(level.tileMap).toEqual(LEVEL_09_LIMBO.tileMap);
    expect(level.enemies).toEqual(LEVEL_09_LIMBO.enemies);
    expect(level.waves).toEqual(LEVEL_09_LIMBO.waves);
    expect(presentation?.tiles.water.textureKey).toBe('limbo_astral');
    expect(presentation?.animations).toHaveLength(3);
    expect(level.decorations.filter(item => item.type === 'limbo.beacon')).toHaveLength(6);
    for (const item of level.decorations) {
      expect(presentation?.decorations[item.type]).toBeDefined();
      if (item.type === 'limbo.beacon') expect(level.tileMap[item.y][item.x]).toBe(0);
    }
  });
});
