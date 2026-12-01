import { composeEnvironmentalDecorations, type EnvironmentalRegion } from './composeEnvironmentalDecorations';
import type { LevelDefinition } from './LevelData';

export function applyVerseEnvironment(
  level: LevelDefinition,
  regions: readonly EnvironmentalRegion[],
): LevelDefinition {
  const actors = [...level.enemies, ...(level.ambush ?? []), ...(level.waves ?? []).flatMap(wave => wave.enemies)];
  const reserved = [
    ...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items, ...level.decorations,
    ...(level.exits ?? []).map(exit => ({ x: exit.x, y: exit.y })),
  ];
  return {
    ...level,
    decorations: [...level.decorations, ...composeEnvironmentalDecorations(level.tileMap, regions, reserved)],
  };
}
