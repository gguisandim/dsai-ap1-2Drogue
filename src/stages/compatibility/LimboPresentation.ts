import type {
  ChapterVisualResources, StageDecorationVisualDefinition, StagePresentationDefinition,
} from '../contracts';

const atlas = 'texture.limbo.astral';
const tileset = 'tileset.limbo.astral';
const theme = 'theme.limbo.crossing';
const environment = 'environment.limbo.void';

function tile(frame: number, alternate: number) {
  return { textureId: atlas, frame, variants: [{ textureId: atlas, frame: alternate }] };
}

const decorations: readonly StageDecorationVisualDefinition[] = [
  { id: 'limbo.void_crack', textureId: atlas, frame: 8, layer: 'terrain', depth: 2 },
  { id: 'limbo.floating_debris', textureId: atlas, frame: 9, layer: 'terrain', depth: 3 },
  { id: 'limbo.reality_distortion', textureId: atlas, frame: 10, layer: 'terrain', depth: 2.1 },
  { id: 'limbo.void_portal', textureId: atlas, frame: 11, layer: 'foreground', depth: 4 },
  { id: 'limbo.eye_of_the_void', textureId: atlas, frame: 12, layer: 'terrain', depth: 3 },
  { id: 'limbo.distorted_clock', textureId: atlas, frame: 13, layer: 'foreground', depth: 4 },
  { id: 'limbo.beacon', textureId: atlas, frame: 14, layer: 'terrain', depth: 2.5 },
];

export const LIMBO_VISUAL_RESOURCES: ChapterVisualResources = {
  textures: [{
    id: atlas, textureKey: 'limbo_astral', frameWidth: 32, frameHeight: 32,
    frameCount: 16, sourceWidth: 128, sourceHeight: 128, pixelArt: true,
  }],
  tilesets: [{
    id: tileset, revision: 1, tileSize: 32,
    tiles: {
      floor: tile(0, 1), wall: tile(2, 3), pillar: tile(4, 5), water: tile(6, 7),
      lava: { textureId: 'texture.legacy.lava' }, exit: { textureId: 'texture.legacy.exit' },
      'locked-door': { textureId: atlas, frame: 15 }, chest: { textureId: 'texture.legacy.chest' },
      spawn: tile(0, 1), boss: tile(0, 1),
    },
  }],
  themes: [{ id: theme, revision: 1, tilesetId: tileset, decorationIds: decorations.map(item => item.id) }],
  decorations,
  environments: [{
    id: environment, ambientColor: 0x221840, lightIntensity: 0.76,
    fog: { color: 0x1b112c, opacity: 0.15, depth: 3.1 },
  }],
};

export const LIMBO_PRESENTATION: StagePresentationDefinition = {
  themeId: theme, environmentId: environment, ambientBudget: 25,
  animations: [
    { id: 'animation.limbo.debris', kind: 'bob', decorationId: 'limbo.floating_debris',
      periodMs: 4100, amplitude: 5, syncGroup: 'limbo.float' },
    { id: 'animation.limbo.clock', kind: 'rotate', decorationId: 'limbo.distorted_clock',
      periodMs: 13400, amplitude: 360, syncGroup: 'limbo.float' },
    { id: 'animation.limbo.portal', kind: 'flicker', decorationId: 'limbo.void_portal',
      periodMs: 2700, amplitude: 0.22 },
  ],
  effects: [
    { id: 'effect.limbo.north', kind: 'local-light', x: 20, y: 4, radius: 185, alpha: 0.34,
      color: 0xd98aff, falloff: 'soft', depth: 3.5, durationMs: 2100, amplitude: 0.12 },
    { id: 'effect.limbo.crossing', kind: 'local-light', x: 20, y: 12, radius: 210, alpha: 0.36,
      color: 0x74d0e7, falloff: 'soft', depth: 3.5, durationMs: 2400 },
    { id: 'effect.limbo.motes', kind: 'spirits', x: 20, y: 13, width: 25, height: 16,
      count: 23, alpha: 0.53, color: 0xbdb0ff, depth: 4.4, durationMs: 3800 },
    { id: 'effect.limbo.fissure', kind: 'mist', x: 20, y: 18, width: 24, height: 5,
      count: 4, alpha: 0.16, color: 0x9373c8, depth: 3.4, durationMs: 6500 },
  ],
};
