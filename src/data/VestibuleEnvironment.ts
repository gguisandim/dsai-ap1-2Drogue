import { composeEnvironmentalDecorations } from './composeEnvironmentalDecorations';
import type { DecorationPlacement, LevelDefinition } from './LevelData';

export const VESTIBULE_LANTERN = 'vestibule.lantern';
export const VESTIBULE_SEAL = 'vestibule.seal';

const lantern = { type: VESTIBULE_LANTERN, layer: 'foreground' } as const;
const seal = { type: VESTIBULE_SEAL, layer: 'terrain' } as const;

export function composeVestibuleDecorations(level: LevelDefinition): DecorationPlacement[] {
  const enemies = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
  const reserved = [
    ...enemies, ...enemies.flatMap(enemy => enemy.patrol ?? []),
    ...level.items, ...level.decorations,
  ];
  const additions = composeEnvironmentalDecorations(level.tileMap, [
    { id: 'vestibule.entry', bounds: [3, 1, 17, 1], tiles: [0], adjacentTo: [1], props: [lantern, seal] },
    { id: 'vestibule.east-wing', bounds: [25, 1, 36, 1], tiles: [0], adjacentTo: [1], props: [lantern, seal] },
    { id: 'vestibule.west-gate', bounds: [18, 15, 19, 16], tiles: [1], adjacentTo: [0], props: [lantern, { ...seal, flipX: true }] },
    { id: 'vestibule.east-gate', bounds: [22, 15, 23, 16], tiles: [1], adjacentTo: [0], props: [lantern, seal] },
    { id: 'vestibule.west-outlet', bounds: [14, 22, 17, 23], tiles: [0], adjacentTo: [1], props: [seal, lantern] },
    { id: 'vestibule.east-outlet', bounds: [25, 22, 28, 23], tiles: [0], adjacentTo: [1], props: [lantern, seal] },
  ], reserved);
  return [...level.decorations, ...additions];
}
