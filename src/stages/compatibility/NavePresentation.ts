import type {
  ChapterVisualResources, StageDecorationVisualDefinition, StageEffectDefinition, StagePresentationDefinition,
} from '../contracts';

const atlas = 'texture.nave.marble';
const tileset = 'tileset.nave.marble';
const theme = 'theme.nave.sanctuary';
const environment = 'environment.nave.sanctuary';

function tile(frame: number, alternate: number) {
  return { textureId: atlas, frame, variants: [{ textureId: atlas, frame: alternate }] };
}

const decorations: readonly StageDecorationVisualDefinition[] = [
  { id: 'nave.grand_chandelier', textureId: atlas, frame: 8, layer: 'foreground', depth: 4.1 },
  { id: 'nave.broken_pew', textureId: atlas, frame: 9, layer: 'terrain', depth: 3.1 },
  { id: 'nave.altar_of_light', textureId: atlas, frame: 10, layer: 'terrain', depth: 3.1 },
  { id: 'nave.holy_water_font', textureId: atlas, frame: 11, layer: 'terrain', depth: 3.1 },
  { id: 'nave.torch_sconce', textureId: atlas, frame: 12, layer: 'foreground', depth: 4.1 },
  { id: 'nave.blood_stain', textureId: atlas, frame: 13, layer: 'terrain', depth: 2.1 },
  { id: 'nave.inlay', textureId: atlas, frame: 14, layer: 'terrain', depth: 2.1 },
  { id: 'nave.reliquary', textureId: atlas, frame: 15, layer: 'foreground', depth: 4.1 },
];

export const NAVE_VISUAL_RESOURCES: ChapterVisualResources = {
  textures: [{
    id: atlas, textureKey: 'nave_marble', frameWidth: 32, frameHeight: 32,
    frameCount: 16, sourceWidth: 128, sourceHeight: 128, pixelArt: true,
  }],
  tilesets: [{
    id: tileset, revision: 1, tileSize: 32,
    tiles: {
      floor: tile(0, 1), wall: tile(2, 3), pillar: tile(4, 5), water: tile(6, 7),
      lava: { textureId: 'texture.legacy.lava' },
      exit: { textureId: 'texture.legacy.exit' },
      'locked-door': tile(2, 3),
      chest: { textureId: 'texture.legacy.chest' },
      spawn: tile(0, 1), boss: tile(0, 1),
    },
  }],
  themes: [{ id: theme, revision: 1, tilesetId: tileset, decorationIds: decorations.map(prop => prop.id) }],
  decorations,
  environments: [{ id: environment, ambientColor: 0x172b25, lightIntensity: 0.84 }],
};

function light(
  name: string, x: number, y: number, color: number, radius: number, alpha: number, amplitude = 0,
): StageEffectDefinition {
  return {
    id: `effect.nave.${name}`, kind: 'local-light', x, y, color, radius, alpha,
    falloff: amplitude ? 'focused' : 'soft', amplitude, depth: 3.6, durationMs: 2250,
  };
}

export const NAVE_PRESENTATION: StagePresentationDefinition = {
  themeId: theme,
  environmentId: environment,
  ambientBudget: 24,
  effects: [
    light('entry', 3, 2, 0x9bbdda, 185, 0.22),
    light('vault', 20, 4, 0xf5cf92, 180, 0.40, 0.18),
    light('pool', 19.5, 12.5, 0x62dbca, 224, 0.45),
    light('altar', 20, 22, 0xffd092, 235, 0.44, 0.14),
    light('side-west', 1, 12, 0xffbb73, 110, 0.35, 0.20),
    light('side-east', 39, 12, 0xffbb73, 110, 0.35, 0.20),
    { id: 'effect.nave.pool-shimmer', kind: 'water-shimmer', color: 0x7fe0ca, alpha: 0.58, depth: 3.7, count: 10, durationMs: 2200 },
    { id: 'effect.nave.incense', kind: 'spirits', x: 20, y: 17, width: 13, height: 14, color: 0xdde4bc, alpha: 0.55, depth: 4.2, count: 16, durationMs: 3700 },
  ],
};
