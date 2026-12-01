import { GameSessionService } from '../application/stages';
import { VERSE_SECTIONS } from '../data/VerseLevelData';
import { LEGACY_RESOLVED_STAGE_PRESENTATION, resolveLegacyVersePresentation } from '../stages';

it('keeps the Sanctuary key, return portal and enemies under its new presentation', () => {
  const original = VERSE_SECTIONS.find(level => level.id === 'verse_03_santuario')!;
  const entered = new GameSessionService().startIndividualStage(original.id);
  expect(entered.ok).toBe(true);
  if (!entered.ok) return;
  const { level, presentation } = entered.value.loadedStage;
  expect(presentation).toEqual(resolveLegacyVersePresentation(original));
  expect(presentation?.enemySprites).toEqual(LEGACY_RESOLVED_STAGE_PRESENTATION.enemySprites);
  expect(presentation?.effects.some(effect => effect.id === 'effect.verse.sanctuary.altar')).toBe(true);
  expect(level.exits).toEqual([{ x: 2, y: 10, to: 1, spawnX: 34, spawnY: 10 }]);
  expect(level.items).toContainEqual({ type: 'key', x: 34, y: 6 });
  expect(level.enemies).toEqual(original.enemies);
  expect(level.ambush).toHaveLength(5);
  expect(level.decorations).toHaveLength(8);
  for (const item of level.decorations) expect(presentation?.decorations[item.type]).toBeDefined();
});
