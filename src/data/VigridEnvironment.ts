import { composeEnvironmentalDecorations } from './composeEnvironmentalDecorations';
import type { DecorationPlacement, LevelDefinition } from './LevelData';

export function composeVigridDecorations(level: LevelDefinition): DecorationPlacement[] {
  const actors = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
  const reserved = [...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items, ...level.decorations];
  const facade = { type: 'vigrid.facade', scale: 2.15, originY: 0.85 } as const;
  return [
    ...level.decorations.map(prop => ({ ...prop, type: `vigrid.${prop.type}` })),
    ...composeEnvironmentalDecorations(level.tileMap, [
      { id: 'vigrid.houses-west', bounds: [13, 6, 17, 6], tiles: [1], adjacentTo: [0], props: [facade] },
      { id: 'vigrid.houses-east', bounds: [22, 6, 26, 6], tiles: [1], adjacentTo: [0], props: [{ ...facade, flipX: true }] },
      { id: 'vigrid.market-west', bounds: [10, 10, 13, 10], tiles: [1], adjacentTo: [0], props: [facade] },
      { id: 'vigrid.market-east', bounds: [26, 10, 29, 10], tiles: [1], adjacentTo: [0], props: [{ ...facade, flipX: true }] },
    ], reserved),
  ];
}
