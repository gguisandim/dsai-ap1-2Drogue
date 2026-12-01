import type { ChapterVisualResources, StageDecorationVisualDefinition, StagePresentationDefinition } from '../contracts';

const atlas = 'texture.ithavoll.celestial';
const tileset = 'tileset.ithavoll.celestial';
const theme = 'theme.ithavoll.summit';
const environment = 'environment.ithavoll.summit';
const frame = (index: number) => ({ textureId: atlas, frame: index });
const floor = { ...frame(0), variants: [frame(1)] };
const wall = { ...frame(2), variants: [frame(3)] };
const decorations: readonly StageDecorationVisualDefinition[] = [
  { id: 'celestial_pillar', ...frame(4), layer: 'terrain', depth: 2.4 },
  { id: 'divine_light_beam', ...frame(7), layer: 'terrain', depth: 2.3 },
  { id: 'ithavoll_seal', ...frame(8), layer: 'terrain', depth: 2.1 },
  { id: 'star_field', ...frame(9), layer: 'background', depth: 0.2 },
  { id: 'angelic_chorus', ...frame(10), layer: 'terrain', depth: 3.1 },
];

export const ITHAVOLL_VISUAL_RESOURCES: ChapterVisualResources = {
  textures: [{ id: atlas, textureKey: 'ithavoll_celestial', frameWidth: 32, frameHeight: 32, frameCount: 12,
    sourceWidth: 128, sourceHeight: 96, pixelArt: true }],
  tilesets: [{ id: tileset, revision: 1, tileSize: 32, tiles: {
    floor, wall, pillar: { ...frame(4), variants: [frame(5)] }, water: frame(6),
    lava: { textureId: 'texture.legacy.lava' }, exit: { textureId: 'texture.legacy.exit' },
    'locked-door': frame(11), chest: { textureId: 'texture.legacy.chest' }, spawn: floor, boss: floor,
  } }],
  themes: [{ id: theme, revision: 1, tilesetId: tileset, decorationIds: decorations.map(item => item.id) }],
  decorations,
  environments: [{ id: environment, ambientColor: 0x4b331c, lightIntensity: 0.86 }],
};

export const ITHAVOLL_PRESENTATION: StagePresentationDefinition = {
  themeId: theme, environmentId: environment, ambientBudget: 22,
  animations: [
    { id: 'animation.ithavoll.star-field', kind: 'flicker', decorationId: 'star_field',
      periodMs: 9400, amplitude: 0.12 },
    { id: 'animation.ithavoll.seal', kind: 'rotate', decorationId: 'ithavoll_seal',
      periodMs: 18000, amplitude: 360 },
    { id: 'animation.ithavoll.beam', kind: 'flicker', decorationId: 'divine_light_beam',
      periodMs: 4000, amplitude: 0.2, syncGroup: 'ithavoll.choir' },
  ],
  effects: [
    { id: 'effect.ithavoll.altar', kind: 'local-light', x: 20, y: 12, radius: 234,
      color: 0xffd27a, falloff: 'soft', alpha: 0.43, depth: 3.4, durationMs: 2500, amplitude: 0.16 },
    { id: 'effect.ithavoll.entry', kind: 'local-light', x: 20, y: 4, radius: 185,
      color: 0xf9ddd2, falloff: 'focused', alpha: 0.28, depth: 3.4, durationMs: 3000 },
    { id: 'effect.ithavoll.choir-dust', kind: 'spirits', x: 20, y: 13, width: 22, height: 17,
      count: 20, color: 0xffe6ab, alpha: 0.58, depth: 4.2, durationMs: 5200 },
  ],
};
