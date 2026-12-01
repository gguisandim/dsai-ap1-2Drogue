import { GameSessionService } from '../application/stages';
import { LEVEL_10_ITHAVOLL } from '../data/LevelData';
import { LEGACY_RESOLVED_STAGE_PRESENTATION } from '../stages';

it('preserves the original Ithavoll level and enemy catalog under the celestial presentation', () => {
  const result = new GameSessionService().startIndividualStage(LEVEL_10_ITHAVOLL.id);
  expect(result.ok).toBe(true);
  if (!result.ok) return;
  const { level, presentation } = result.value.loadedStage;
  expect(level).toEqual(LEVEL_10_ITHAVOLL);
  expect(presentation?.enemySprites).toEqual(LEGACY_RESOLVED_STAGE_PRESENTATION.enemySprites);
  expect(presentation?.animations?.map(item => item.kind)).toEqual(['flicker', 'rotate', 'flicker']);
  for (const item of level.decorations) expect(presentation?.decorations[item.type]).toBeDefined();
});
