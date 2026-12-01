import type {
  ChapterVisualResources, StageAmbientAnimationDefinition, StageDecorationVisualDefinition,
  StageEffectDefinition, StagePresentationDefinition,
} from '../contracts';

const atlas = 'texture.crypt.stone';
const tileset = 'tileset.crypt.stone';
const theme = 'theme.crypt.mausoleum';
const environment = 'environment.crypt.mausoleum';
const audioProfile = 'audio.crypt.mausoleum';

function tile(frame: number, alternate: number) {
  return { textureId: atlas, frame, variants: [{ textureId: atlas, frame: alternate }] };
}

function prop(
  id: string,
  frame: number,
  layer: StageDecorationVisualDefinition['layer'],
  depth: number,
  defaultScale?: number,
): StageDecorationVisualDefinition {
  return {
    id: `crypt.${id}`, textureId: atlas, frame, layer, depth,
    ...(defaultScale ? { defaultScale } : {}),
  };
}

const decorations = [
  prop('sarcophagus', 6, 'terrain', 2.2),
  prop('witch_coffin', 7, 'terrain', 2.2),
  prop('umbra_symbol', 8, 'terrain', -0.8),
  prop('magic_circle', 9, 'terrain', -0.7),
  prop('candelabra', 10, 'foreground', 4.1),
  prop('cobweb', 11, 'foreground', 4.3),
  prop('dust_mote', 12, 'foreground', 4.2),
  prop('mourning_statue', 13, 'foreground', 4.1, 1.2),
  prop('witch_portrait', 14, 'foreground', 4.2, 1.15),
  prop('memorial_plaque', 15, 'terrain', 2.3, 1.1),
  prop('thorn_wreath', 16, 'terrain', 2.0, 1.1),
  prop('ossuary_niche', 17, 'terrain', 2.4, 1.2),
  prop('bone_urn', 18, 'terrain', 2.2, 1.1),
  prop('censer', 19, 'foreground', 4.2, 1.15),
  prop('grave_slab', 20, 'terrain', 2.0, 1.15),
  prop('runestone', 21, 'foreground', 4.1, 1.2),
  prop('spellbook', 22, 'terrain', 2.2, 1.15),
  prop('ritual_dagger', 23, 'terrain', 2.1, 1.1),
  prop('soul_candle', 24, 'foreground', 4.1, 1.15),
  prop('veil_drape', 25, 'foreground', 4.2, 1.2),
  prop('offering_bowl', 26, 'terrain', 2.1, 1.1),
  prop('candle_cluster', 27, 'foreground', 4.1, 1.1),
];

export const CRYPT_VISUAL_RESOURCES: ChapterVisualResources = {
  textures: [{
    id: atlas, textureKey: 'crypt_stone', frameWidth: 32, frameHeight: 32,
    frameCount: 28, sourceWidth: 224, sourceHeight: 128, pixelArt: true,
  }],
  tilesets: [{
    id: tileset, revision: 1, tileSize: 32,
    tiles: {
      floor: tile(0, 1), wall: tile(2, 3), pillar: tile(4, 5),
      water: { textureId: 'texture.legacy.water' },
      lava: { textureId: 'texture.legacy.lava' },
      exit: { textureId: 'texture.legacy.exit' },
      'locked-door': { textureId: atlas, frame: 20 },
      chest: { textureId: 'texture.legacy.chest' },
      spawn: tile(0, 1), boss: { textureId: atlas, frame: 13 },
    },
  }],
  themes: [{ id: theme, revision: 1, tilesetId: tileset, decorationIds: decorations.map(item => item.id) }],
  decorations,
  environments: [{
    id: environment, ambientColor: 0x111426, lightIntensity: 0.48,
    fog: { color: 0x080a14, opacity: 0.38, depth: 3.6 },
  }],
  sounds: [
    { id: 'sound.crypt.drone', kind: 'synth', waveform: 'sine', frequency: 44, volume: 0.04 },
    { id: 'sound.crypt.whisper', kind: 'synth', waveform: 'sine', frequency: 146, volume: 0.028 },
    { id: 'sound.crypt.bell', kind: 'synth', waveform: 'triangle', frequency: 392, volume: 0.03 },
  ],
  audioProfiles: [{
    id: audioProfile, masterVolume: 0.58,
    emitters: [
      { id: 'emitter.crypt.circle', soundId: 'sound.crypt.drone', x: 20, y: 12, radius: 24 },
      { id: 'emitter.crypt.west-candles', soundId: 'sound.crypt.whisper', x: 11, y: 2, radius: 14 },
      { id: 'emitter.crypt.east-candles', soundId: 'sound.crypt.whisper', x: 29, y: 2, radius: 14 },
      { id: 'emitter.crypt.south-west', soundId: 'sound.crypt.bell', x: 11, y: 22, radius: 15 },
      { id: 'emitter.crypt.south-east', soundId: 'sound.crypt.bell', x: 29, y: 22, radius: 15 },
    ],
  }],
};

const animations: readonly StageAmbientAnimationDefinition[] = [
  { id: 'animation.crypt.candelabra', kind: 'flicker', decorationId: 'crypt.candelabra',
    periodMs: 1900, amplitude: 0.24, phase: 0 },
  { id: 'animation.crypt.magic-circle', kind: 'flicker', decorationId: 'crypt.magic_circle',
    periodMs: 3600, amplitude: 0.16, phase: 0.2 },
  { id: 'animation.crypt.umbra-symbol', kind: 'flicker', decorationId: 'crypt.umbra_symbol',
    periodMs: 2800, amplitude: 0.22, phase: 0.35 },
  { id: 'animation.crypt.witch-portrait', kind: 'flicker', decorationId: 'crypt.witch_portrait',
    periodMs: 4400, amplitude: 0.12, phase: 0.5 },
  { id: 'animation.crypt.censer', kind: 'swing', decorationId: 'crypt.censer',
    periodMs: 3600, amplitude: 10, syncGroup: 'crypt.rites' },
  { id: 'animation.crypt.veil-drape', kind: 'swing', decorationId: 'crypt.veil_drape',
    periodMs: 5200, amplitude: 7, syncGroup: 'crypt.rites' },
  { id: 'animation.crypt.cobweb', kind: 'swing', decorationId: 'crypt.cobweb',
    periodMs: 6400, amplitude: 4, phase: 0.4 },
  { id: 'animation.crypt.dust-mote', kind: 'bob', decorationId: 'crypt.dust_mote',
    periodMs: 3000, amplitude: 2, phase: 0.6 },
  { id: 'animation.crypt.spellbook', kind: 'bob', decorationId: 'crypt.spellbook',
    periodMs: 4200, amplitude: 1.5, phase: 0.15 },
  { id: 'animation.crypt.soul-candle', kind: 'flicker', decorationId: 'crypt.soul_candle',
    periodMs: 1300, amplitude: 0.3, phase: 0.25 },
  { id: 'animation.crypt.candle-cluster', kind: 'flicker', decorationId: 'crypt.candle_cluster',
    periodMs: 1600, amplitude: 0.22, phase: 0.7 },
];

const candles = [
  { id: 'north-west', x: 11, y: 2 }, { id: 'north-east', x: 29, y: 2 },
  { id: 'south-west', x: 11, y: 22 }, { id: 'south-east', x: 29, y: 22 },
];

const tableaux = [
  { id: 'memorial', x: 5, y: 4 }, { id: 'reliquary', x: 35, y: 4 },
  { id: 'mourning', x: 5, y: 20 }, { id: 'offerings', x: 35, y: 20 },
];

export const CRYPT_PRESENTATION: StagePresentationDefinition = {
  themeId: theme,
  environmentId: environment,
  audioProfileId: audioProfile,
  ambientBudget: 34,
  animations,
  effects: [
    ...candles.map(({ id, x, y }): StageEffectDefinition => ({
      id: `effect.crypt.${id}`, kind: 'local-light', x, y, radius: 132,
      color: 0xffb45e, falloff: 'soft', alpha: 0.3, depth: 3.6, durationMs: 2300, amplitude: 0.2,
    })),
    ...tableaux.map(({ id, x, y }): StageEffectDefinition => ({
      id: `effect.crypt.${id}-glow`, kind: 'local-light', x, y, radius: 124,
      color: 0x7a5cff, falloff: 'soft', alpha: 0.13, depth: 3.6, durationMs: 4200, amplitude: 0.12,
    })),
    { id: 'effect.crypt.umbra-pulse', kind: 'pulse', x: 20, y: 12, radius: 64,
      color: 0x9a5cff, alpha: 0.09, depth: 3.8, durationMs: 2800, amplitude: 0.18 },
    { id: 'effect.crypt.spirits', kind: 'spirits', x: 20, y: 12, width: 16, height: 10,
      color: 0x9fe8d8, alpha: 0.34, depth: 4.2, count: 16, durationMs: 5600, amplitude: 24 },
    { id: 'effect.crypt.crypt-mist', kind: 'mist', x: 20, y: 21, width: 18, height: 4,
      color: 0x6d5a8a, alpha: 0.11, depth: 3.5, count: 4, durationMs: 7600, amplitude: 48 },
    { id: 'effect.crypt.dust', kind: 'fireflies', x: 20, y: 7, width: 22, height: 12,
      color: 0xd8cfae, alpha: 0.28, depth: 4.1, count: 14, durationMs: 5000, amplitude: 10 },
  ],
};
