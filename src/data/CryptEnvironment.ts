import { composeEnvironmentalDecorations } from './composeEnvironmentalDecorations';
import type { DecorationPlacement, LevelDefinition } from './LevelData';

export function composeCryptDecorations(level: LevelDefinition): DecorationPlacement[] {
  const statue = { type: 'crypt.mourning_statue', layer: 'foreground' } as const;
  const portrait = { type: 'crypt.witch_portrait', layer: 'foreground' } as const;
  const plaque = { type: 'crypt.memorial_plaque', layer: 'terrain' } as const;
  const wreath = { type: 'crypt.thorn_wreath', layer: 'terrain' } as const;
  const niche = { type: 'crypt.ossuary_niche', layer: 'terrain' } as const;
  const urn = { type: 'crypt.bone_urn', layer: 'terrain' } as const;
  const censer = { type: 'crypt.censer', layer: 'foreground' } as const;
  const slab = { type: 'crypt.grave_slab', layer: 'terrain' } as const;
  const runestone = { type: 'crypt.runestone', layer: 'foreground' } as const;
  const book = { type: 'crypt.spellbook', layer: 'terrain' } as const;
  const dagger = { type: 'crypt.ritual_dagger', layer: 'terrain' } as const;
  const candle = { type: 'crypt.soul_candle', layer: 'foreground' } as const;
  const veil = { type: 'crypt.veil_drape', layer: 'foreground' } as const;
  const bowl = { type: 'crypt.offering_bowl', layer: 'terrain' } as const;
  const cluster = { type: 'crypt.candle_cluster', layer: 'foreground' } as const;
  const actors = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
  const reserved = [...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items, ...level.decorations];
  return [
    ...level.decorations.map(prop => ({ ...prop, type: `crypt.${prop.type}` })),
    ...composeEnvironmentalDecorations(level.tileMap, [
      { id: 'crypt.memorial', bounds: [1, 1, 9, 7], tiles: [0], adjacentTo: [1, 2],
        minimumSpacing: 3, props: [statue, portrait, plaque, wreath] },
      { id: 'crypt.reliquary', bounds: [30, 1, 38, 7], tiles: [0], adjacentTo: [1, 2],
        minimumSpacing: 3, props: [niche, urn, censer, slab] },
      { id: 'crypt.ritual', bounds: [14, 9, 25, 16], tiles: [0],
        minimumSpacing: 3, props: [runestone, book, dagger, candle] },
      { id: 'crypt.mourning', bounds: [1, 17, 9, 23], tiles: [0], adjacentTo: [1, 2],
        minimumSpacing: 3, props: [statue, veil, bowl] },
      { id: 'crypt.offerings', bounds: [30, 17, 38, 23], tiles: [0], adjacentTo: [1, 2],
        minimumSpacing: 3, props: [bowl, cluster, urn] },
    ], reserved),
  ];
}
