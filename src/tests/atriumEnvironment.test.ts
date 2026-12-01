import { GameSessionService } from '../application/stages';
import { VERSE_SECTIONS } from '../data/VerseLevelData';
import { LEGACY_RESOLVED_STAGE_PRESENTATION, resolveLegacyVersePresentation } from '../stages';

it('shares the Atrium presentation between the selector and direct legacy traversal', () => {
  const atrium = VERSE_SECTIONS.find(level => level.id === 'verse_01_atrium')!;
  const entered = new GameSessionService().startIndividualStage(atrium.id);
  expect(entered.ok).toBe(true);
  if (!entered.ok) return;
  const { level, presentation } = entered.value.loadedStage;
  expect(presentation?.enemySprites).toEqual(LEGACY_RESOLVED_STAGE_PRESENTATION.enemySprites);
  expect(presentation).toEqual(resolveLegacyVersePresentation(atrium));
  expect(level).toEqual(atrium);
  expect(level.exits).toEqual([{ x: 29, y: 8, to: 1, spawnX: 4, spawnY: 9 }]);
  expect(level.decorations).toHaveLength(7);
  expect(level.decorations.every(item => level.tileMap[item.y][item.x] === 0)).toBe(true);
});
