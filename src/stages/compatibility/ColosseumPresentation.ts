import type {
  ChapterVisualResources, StageDecorationVisualDefinition, StageEffectDefinition, StagePresentationDefinition,
} from '../contracts';

const atlas = 'texture.colosseum.sandstone';
const tileset = 'tileset.colosseum.sandstone';
const theme = 'theme.colosseum.arena';
const environment = 'environment.colosseum.arena';
const audioProfile = 'audio.colosseum.arena';

function tile(frame: number, alternate: number) {
  return { textureId: atlas, frame, variants: [{ textureId: atlas, frame: alternate }] };
}

function prop(id: string, frame: number, layer: StageDecorationVisualDefinition['layer'], depth: number):
StageDecorationVisualDefinition {
  return { id: `colosseum.${id}`, textureId: atlas, frame, layer, depth };
}

const decorations = [
  prop('broken_column', 4, 'terrain', 2.4),
  prop('gladiator_skeleton', 6, 'terrain', 2.2),
  prop('spectator_stands', 7, 'terrain', 3.1),
  prop('sand_pit', 8, 'terrain', -1.5),
  prop('iron_gate', 9, 'foreground', 4.1),
  prop('weapon_rack', 10, 'terrain', 3.1),
  prop('torch_brazier', 11, 'foreground', 4.1),
  prop('trophy', 12, 'foreground', 4.1),
  prop('rubble', 13, 'terrain', 2.2),
];

export const COLOSSEUM_VISUAL_RESOURCES: ChapterVisualResources = {
  textures: [{
    id: atlas, textureKey: 'colosseum_sandstone', frameWidth: 32, frameHeight: 32,
    frameCount: 16, sourceWidth: 128, sourceHeight: 128, pixelArt: true,
  }],
  tilesets: [{
    id: tileset, revision: 1, tileSize: 32,
    tiles: {
      floor: tile(0, 1), wall: tile(2, 3), pillar: tile(4, 5),
      water: { textureId: 'texture.legacy.water' },
      lava: { textureId: 'texture.legacy.lava' },
      exit: { textureId: 'texture.legacy.exit' },
      'locked-door': { textureId: atlas, frame: 14 },
      chest: { textureId: 'texture.legacy.chest' },
      spawn: tile(0, 1), boss: { textureId: atlas, frame: 15 },
    },
  }],
  themes: [{ id: theme, revision: 1, tilesetId: tileset, decorationIds: decorations.map(item => item.id) }],
  decorations,
  environments: [{ id: environment, ambientColor: 0x3a2428, lightIntensity: 0.82 }],
  sounds: [
    { id: 'sound.colosseum.ring-breeze', kind: 'synth', waveform: 'sine', frequency: 68, volume: 0.045 },
    { id: 'sound.colosseum.iron-echo', kind: 'synth', waveform: 'triangle', frequency: 114, volume: 0.036 },
  ],
  audioProfiles: [{
    id: audioProfile, masterVolume: 0.65,
    emitters: [
      { id: 'emitter.colosseum.west-stands', soundId: 'sound.colosseum.ring-breeze', x: 3, y: 12, radius: 16 },
      { id: 'emitter.colosseum.east-stands', soundId: 'sound.colosseum.ring-breeze', x: 36, y: 12, radius: 16 },
      { id: 'emitter.colosseum.gate', soundId: 'sound.colosseum.iron-echo', x: 20, y: 21, radius: 15 },
    ],
  }],
};

const braziers = [
  { id: 'north-west', x: 11, y: 1 }, { id: 'north-east', x: 28, y: 1 },
  { id: 'south-west', x: 11, y: 23 }, { id: 'south-east', x: 28, y: 23 },
];

export const COLOSSEUM_PRESENTATION: StagePresentationDefinition = {
  themeId: theme,
  environmentId: environment,
  audioProfileId: audioProfile,
  ambientBudget: 20,
  effects: [
    ...braziers.map(({ id, x, y }): StageEffectDefinition => ({
      id: `effect.colosseum.${id}`, kind: 'local-light', x, y, radius: 137,
      color: 0xfac076, falloff: 'soft', alpha: 0.38, depth: 3.6, durationMs: 2400, amplitude: 0.18,
    })),
    { id: 'effect.colosseum.arena-sand', kind: 'fireflies', x: 20, y: 12, width: 20, height: 15,
      color: 0xf4d09d, alpha: 0.40, depth: 4.1, count: 18, durationMs: 4600, amplitude: 14 },
    { id: 'effect.colosseum.haze', kind: 'mist', x: 20, y: 20, width: 18, height: 4,
      color: 0xb58055, alpha: 0.11, depth: 3.5, count: 4, durationMs: 6800, amplitude: 44 },
  ],
};
