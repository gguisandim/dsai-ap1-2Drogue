import { composeEnvironmentalDecorations } from './composeEnvironmentalDecorations';
import type { DecorationPlacement, LevelDefinition } from './LevelData';

export function composeInfernoDecorations(level: LevelDefinition): DecorationPlacement[] {
  const vent = { type: 'inferno.magma_vent', layer: 'terrain' } as const;
  const spire = { type: 'inferno.obsidian_spire', layer: 'foreground' } as const;
  const brazier = { type: 'inferno.ember_brazier', layer: 'foreground' } as const;
  const fall = { type: 'inferno.lava_fall', layer: 'terrain' } as const;
  const slab = { type: 'inferno.cracked_slab', layer: 'terrain' } as const;
  const actors = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
  const reserved = [...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items, ...level.decorations];
  return [
    ...level.decorations.map(prop => ({ ...prop, type: `inferno.${prop.type}` })),
    ...composeEnvironmentalDecorations(level.tileMap, [
      { id: 'inferno.upper-west', bounds: [1, 1, 18, 10], tiles: [0], adjacentTo: [4],
        minimumSpacing: 3, props: [vent, spire, brazier] },
      { id: 'inferno.upper-east', bounds: [21, 1, 38, 10], tiles: [0], adjacentTo: [4],
        minimumSpacing: 3, props: [fall, vent, spire] },
      { id: 'inferno.lower-west', bounds: [1, 18, 18, 23], tiles: [0], adjacentTo: [4],
        minimumSpacing: 3, props: [brazier, fall, slab] },
      { id: 'inferno.lower-east', bounds: [21, 18, 38, 23], tiles: [0], adjacentTo: [4],
        minimumSpacing: 3, props: [spire, brazier, vent] },
    ], reserved),
  ];
}
