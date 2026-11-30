import { composeEnvironmentalDecorations } from './composeEnvironmentalDecorations';
import type { DecorationPlacement, LevelDefinition } from './LevelData';

export function composeColosseumDecorations(level: LevelDefinition): DecorationPlacement[] {
  const trophy = { type: 'colosseum.trophy', layer: 'foreground' } as const;
  const rubble = { type: 'colosseum.rubble', layer: 'terrain' } as const;
  const actors = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
  const reserved = [...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items, ...level.decorations];
  return [
    ...level.decorations.map(prop => ({ ...prop, type: `colosseum.${prop.type}` })),
    ...composeEnvironmentalDecorations(level.tileMap, [
      { id: 'colosseum.upper-ring', bounds: [12, 1, 27, 1], tiles: [0], adjacentTo: [1],
        minimumSpacing: 3, props: [trophy, rubble, { ...trophy, flipX: true }] },
      { id: 'colosseum.lower-ring', bounds: [12, 23, 27, 23], tiles: [0], adjacentTo: [1],
        minimumSpacing: 3, props: [rubble, trophy, { ...rubble, flipX: true }] },
    ], reserved),
  ];
}
