import { composeEnvironmentalDecorations } from './composeEnvironmentalDecorations';
import type { DecorationPlacement, LevelDefinition } from './LevelData';

export function composeClocktowerDecorations(level: LevelDefinition): DecorationPlacement[] {
  const wheel = { type: 'clocktower.escape_wheel', layer: 'terrain' } as const;
  const weight = { type: 'clocktower.counterweight', layer: 'foreground' } as const;
  const valve = { type: 'clocktower.brass_valve', layer: 'terrain' } as const;
  const actors = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
  const reserved = [...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items, ...level.decorations];
  return [
    ...level.decorations.map(prop => ({ ...prop, type: `clocktower.${prop.type}` })),
    ...composeEnvironmentalDecorations(level.tileMap, [
      { id: 'clocktower.upper-west', bounds: [1, 1, 13, 9], tiles: [0], adjacentTo: [1],
        minimumSpacing: 3, props: [wheel, weight, valve] },
      { id: 'clocktower.upper-east', bounds: [26, 1, 38, 9], tiles: [0], adjacentTo: [1],
        minimumSpacing: 3, props: [valve, wheel, weight] },
      { id: 'clocktower.lower-west', bounds: [1, 18, 13, 23], tiles: [0], adjacentTo: [1],
        minimumSpacing: 3, props: [weight, valve, wheel] },
      { id: 'clocktower.lower-east', bounds: [26, 18, 38, 23], tiles: [0], adjacentTo: [1],
        minimumSpacing: 3, props: [wheel, valve, weight] },
    ], reserved),
  ];
}
