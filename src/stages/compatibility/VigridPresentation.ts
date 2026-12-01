import type {
  ChapterVisualResources,
  StageDecorationVisualDefinition,
  StagePresentationDefinition,
} from '../contracts';

const atlas = 'texture.vigrid.streets';
const tileset = 'tileset.vigrid.streets';
const theme = 'theme.vigrid.market';
const environment = 'environment.vigrid.dusk';

function tile(frame: number, alternate: number) {
  return { textureId: atlas, frame, variants: [{ textureId: atlas, frame: alternate }] };
}

const decorations: readonly StageDecorationVisualDefinition[] = [
  { id: 'vigrid.fountain', textureId: atlas, frame: 4, layer: 'terrain', depth: 3 },
  { id: 'vigrid.street_lamp', textureId: atlas, frame: 5, layer: 'foreground', depth: 4 },
  { id: 'vigrid.flower_pot', textureId: atlas, frame: 6, layer: 'terrain', depth: 3 },
  { id: 'vigrid.cobblestone_crack', textureId: atlas, frame: 7, layer: 'terrain', depth: 2.1 },
  { id: 'vigrid.market_stall_broken', textureId: atlas, frame: 8, layer: 'terrain', depth: 3 },
  { id: 'vigrid.ivy_wall', textureId: atlas, frame: 9, layer: 'terrain', depth: 2.7 },
  { id: 'vigrid.italian_flag_banner', textureId: atlas, frame: 10, layer: 'foreground', depth: 4 },
  { id: 'vigrid.facade', textureId: atlas, frame: 11, layer: 'foreground', depth: 6.1,
    occlusion: { minimumAlpha: 0.28, fadeMs: 160 } },
  { id: 'vigrid.pigeon_flock', textureId: atlas, frame: 12, layer: 'terrain', depth: 2.8 },
];

export const VIGRID_VISUAL_RESOURCES: ChapterVisualResources = {
  textures: [{
    id: atlas, textureKey: 'vigrid_streets', frameWidth: 32, frameHeight: 32,
    frameCount: 16, sourceWidth: 128, sourceHeight: 128, pixelArt: true,
  }],
  tilesets: [{
    id: tileset, revision: 1, tileSize: 32,
    tiles: {
      floor: tile(0, 1), wall: tile(2, 3), pillar: tile(13, 15),
      water: { textureId: atlas, frame: 14 },
      lava: { textureId: 'texture.legacy.lava' },
      exit: { textureId: 'texture.legacy.exit' },
      'locked-door': tile(2, 3),
      chest: { textureId: 'texture.legacy.chest' },
      spawn: tile(0, 1), boss: tile(0, 1),
    },
  }],
  themes: [{ id: theme, revision: 1, tilesetId: tileset, decorationIds: decorations.map(prop => prop.id) }],
  decorations,
  environments: [{ id: environment, ambientColor: 0x312c43, lightIntensity: 0.76 }],
};

export const VIGRID_PRESENTATION: StagePresentationDefinition = {
  themeId: theme,
  environmentId: environment,
  ambientBudget: 22,
  effects: [
    { id: 'effect.vigrid.fountain', kind: 'local-light', x: 20, y: 9, radius: 98, alpha: 0.35, depth: 3.4,
      color: 0x80cacf, falloff: 'soft', durationMs: 2200, amplitude: 0.14 },
    { id: 'effect.vigrid.gate', kind: 'local-light', x: 5, y: 2, radius: 136, alpha: 0.34, depth: 3.5,
      color: 0xffc278, falloff: 'soft', durationMs: 3000 },
    { id: 'effect.vigrid.west-market', kind: 'local-light', x: 8, y: 18, radius: 154, alpha: 0.38, depth: 3.5,
      color: 0xe5ac66, falloff: 'focused', durationMs: 2200, amplitude: 0.22 },
    { id: 'effect.vigrid.east-market', kind: 'local-light', x: 34, y: 18, radius: 154, alpha: 0.38, depth: 3.5,
      color: 0xe5ac66, falloff: 'focused', durationMs: 2800, amplitude: 0.23 },
    { id: 'effect.vigrid.street-dust', kind: 'fireflies', x: 20, y: 12, width: 24, height: 16, count: 20,
      color: 0xeac8a2, alpha: 0.35, depth: 4.2, durationMs: 3300, amplitude: 12 },
  ],
};
