import { composeEnvironmentalDecorations } from './composeEnvironmentalDecorations';
import type { DecorationPlacement, LevelDefinition } from './LevelData';

export function composeLimboDecorations(level: LevelDefinition): DecorationPlacement[] {
  const beacon = { type: 'limbo.beacon', layer: 'terrain' } as const;
  const actors = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
  return [
    ...level.decorations.map(item => ({ ...item, type: `limbo.${item.type}` })),
    ...composeEnvironmentalDecorations(level.tileMap, [
      { id: 'limbo.crossing-west', bounds: [2, 2, 18, 22], tiles: [0], adjacentTo: [3],
        minimumSpacing: 4, props: [beacon, beacon, { ...beacon, flipX: true }] },
      { id: 'limbo.crossing-east', bounds: [21, 2, 37, 22], tiles: [0], adjacentTo: [3],
        minimumSpacing: 4, props: [beacon, { ...beacon, flipX: true }, beacon] },
    ], [...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items, ...level.decorations]),
  ];
}
