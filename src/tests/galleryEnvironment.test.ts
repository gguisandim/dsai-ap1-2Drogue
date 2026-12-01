import { GameSessionService } from '../application/stages';
import { VERSE_SECTIONS } from '../data/VerseLevelData';
import { LEGACY_RESOLVED_STAGE_PRESENTATION, resolveLegacyVersePresentation } from '../stages';

it('preserves both Gallery doors and the legacy ambush under the new art', () => {
  const original = VERSE_SECTIONS.find(level => level.id === 'verse_02_galeria')!;
  const entered = new GameSessionService().startIndividualStage(original.id);
  expect(entered.ok).toBe(true);
  if (!entered.ok) return;
  const { level, presentation } = entered.value.loadedStage;
  expect(presentation).toEqual(resolveLegacyVersePresentation(original));
  expect(presentation?.enemySprites).toEqual(LEGACY_RESOLVED_STAGE_PRESENTATION.enemySprites);
  expect(presentation?.effects.some(effect => effect.kind === 'mist')).toBe(true);
  expect(level.exits?.map(exit => exit.to)).toEqual([0, 2]);
  expect(level.ambush).toHaveLength(5);
  expect(level.decorations).toHaveLength(8);
  for (const item of level.decorations) expect(presentation?.decorations[item.type]).toBeDefined();
});
