import { composeEnvironmentalDecorations } from './composeEnvironmentalDecorations';
import type { DecorationPlacement, LevelDefinition } from './LevelData';

const inlay = { type: 'nave.inlay', layer: 'terrain', depth: 2.1 } as const;
const reliquary = { type: 'nave.reliquary', layer: 'foreground' } as const;

export function composeNaveDecorations(level: LevelDefinition): DecorationPlacement[] {
  const actors = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
  const reserved = [...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items, ...level.decorations];
  const additions = composeEnvironmentalDecorations(level.tileMap, [
    { id: 'nave.west-entry', bounds: [4, 1, 12, 1], tiles: [0], adjacentTo: [1], props: [reliquary, inlay] },
    { id: 'nave.east-entry', bounds: [27, 1, 35, 1], tiles: [0], adjacentTo: [1], props: [reliquary, inlay] },
    { id: 'nave.west-pool', bounds: [17, 11, 18, 14], tiles: [0], adjacentTo: [3], props: [inlay, inlay] },
    { id: 'nave.east-pool', bounds: [21, 11, 23, 14], tiles: [0], adjacentTo: [3], props: [inlay, inlay] },
    { id: 'nave.altar', bounds: [16, 23, 24, 23], tiles: [0], adjacentTo: [1], props: [reliquary, reliquary, inlay] },
  ], reserved);
  return [...level.decorations.map(prop => ({ ...prop, type: `nave.${prop.type}` })), ...additions];
}
