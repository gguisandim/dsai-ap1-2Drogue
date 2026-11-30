import type {
  ChapterVisualResources, StageAmbientAnimationDefinition, StageDecorationVisualDefinition,
  StageEffectDefinition, StagePresentationDefinition,
} from '../contracts';

const atlas = 'texture.inferno.obsidian';
const tileset = 'tileset.inferno.obsidian';
const theme = 'theme.inferno.chasm';
const environment = 'environment.inferno.chasm';
const audioProfile = 'audio.inferno.chasm';

function tile(frame: number, alternate: number) {
  return { textureId: atlas, frame, variants: [{ textureId: atlas, frame: alternate }] };
}

function prop(id: string, frame: number, layer: StageDecorationVisualDefinition['layer'], depth: number):
StageDecorationVisualDefinition {
  return { id: `inferno.${id}`, textureId: atlas, frame, layer, depth };
}

const decorations = [
  prop('lava_geyser', 8, 'terrain', 2.3),
  prop('obsidian_bridge', 14, 'terrain', 2.1),
  prop('demon_skull', 15, 'foreground', 4.2),
  prop('bone_pile', 12, 'terrain', 2.2),
  prop('flame_pillar', 10, 'foreground', 4.1),
  prop('cracked_ground', 14, 'terrain', -0.5),
  prop('infernal_chain', 13, 'foreground', 4.2),
  prop('magma_vent', 8, 'terrain', 2.3),
  prop('obsidian_spire', 9, 'foreground', 4.2),
  prop('ember_brazier', 10, 'foreground', 4.1),
  prop('lava_fall', 11, 'terrain', 2.5),
  prop('cracked_slab', 14, 'terrain', 2.0),
];

export const INFERNO_VISUAL_RESOURCES: ChapterVisualResources = {
  textures: [{
    id: atlas, textureKey: 'inferno_obsidian', frameWidth: 32, frameHeight: 32,
    frameCount: 16, sourceWidth: 128, sourceHeight: 128, pixelArt: true,
  }],
  tilesets: [{
    id: tileset, revision: 1, tileSize: 32,
    tiles: {
      floor: tile(0, 1), wall: tile(2, 3), pillar: tile(4, 5),
      water: { textureId: 'texture.legacy.water' },
      lava: tile(6, 7),
      exit: { textureId: 'texture.legacy.exit' },
      'locked-door': { textureId: atlas, frame: 13 },
      chest: { textureId: 'texture.legacy.chest' },
      spawn: tile(0, 1), boss: { textureId: atlas, frame: 15 },
    },
  }],
  themes: [{ id: theme, revision: 1, tilesetId: tileset, decorationIds: decorations.map(item => item.id) }],
  decorations,
  environments: [{
    id: environment, ambientColor: 0x2a0a06, lightIntensity: 0.6,
    fog: { color: 0x1a0503, opacity: 0.42, depth: 3.4 },
  }],
  sounds: [
    { id: 'sound.inferno.rumble', kind: 'synth', waveform: 'sawtooth', frequency: 42, volume: 0.05 },
    { id: 'sound.inferno.crackle', kind: 'synth', waveform: 'square', frequency: 96, volume: 0.032 },
    { id: 'sound.inferno.wail', kind: 'synth', waveform: 'sine', frequency: 220, volume: 0.028 },
  ],
  audioProfiles: [{
    id: audioProfile, masterVolume: 0.6,
    emitters: [
      { id: 'emitter.inferno.chasm', soundId: 'sound.inferno.rumble', x: 20, y: 12, radius: 26 },
      { id: 'emitter.inferno.north-west', soundId: 'sound.inferno.crackle', x: 7, y: 1, radius: 14 },
      { id: 'emitter.inferno.north-east', soundId: 'sound.inferno.crackle', x: 33, y: 1, radius: 14 },
      { id: 'emitter.inferno.south-west', soundId: 'sound.inferno.crackle', x: 7, y: 23, radius: 14 },
      { id: 'emitter.inferno.south-east', soundId: 'sound.inferno.crackle', x: 33, y: 23, radius: 14 },
      { id: 'emitter.inferno.skull', soundId: 'sound.inferno.wail', x: 20, y: 10, radius: 18 },
    ],
  }],
};

const animations: readonly StageAmbientAnimationDefinition[] = [
  { id: 'animation.inferno.geyser-flicker', kind: 'flicker', decorationId: 'inferno.lava_geyser',
    periodMs: 1800, amplitude: 0.18, phase: 0 },
  { id: 'animation.inferno.flame-pillar', kind: 'flicker', decorationId: 'inferno.flame_pillar',
    periodMs: 950, amplitude: 0.26, phase: 0.2 },
  { id: 'animation.inferno.infernal-chain', kind: 'swing', decorationId: 'inferno.infernal_chain',
    periodMs: 4200, amplitude: 8, syncGroup: 'inferno.heat' },
  { id: 'animation.inferno.magma-vent', kind: 'flicker', decorationId: 'inferno.magma_vent',
    periodMs: 2200, amplitude: 0.16, phase: 0.3 },
  { id: 'animation.inferno.ember-brazier', kind: 'flicker', decorationId: 'inferno.ember_brazier',
    periodMs: 1200, amplitude: 0.28, phase: 0.4 },
  { id: 'animation.inferno.lava-fall', kind: 'bob', decorationId: 'inferno.lava_fall',
    periodMs: 2600, amplitude: 2, syncGroup: 'inferno.heat' },
  { id: 'animation.inferno.demon-skull', kind: 'flicker', decorationId: 'inferno.demon_skull',
    periodMs: 3200, amplitude: 0.14, phase: 0.6 },
  { id: 'animation.inferno.cracked-ground', kind: 'flicker', decorationId: 'inferno.cracked_ground',
    periodMs: 2800, amplitude: 0.1, phase: 0.8 },
];

const lights = [
  { id: 'north-west', x: 7, y: 1 }, { id: 'north-east', x: 33, y: 1 },
  { id: 'south-west', x: 7, y: 23 }, { id: 'south-east', x: 33, y: 23 },
];

export const INFERNO_PRESENTATION: StagePresentationDefinition = {
  themeId: theme,
  environmentId: environment,
  audioProfileId: audioProfile,
  ambientBudget: 36,
  animations,
  effects: [
    ...lights.map(({ id, x, y }): StageEffectDefinition => ({
      id: `effect.inferno.${id}`, kind: 'local-light', x, y, radius: 148,
      color: 0xff7a1c, falloff: 'soft', alpha: 0.32, depth: 3.6, durationMs: 2200, amplitude: 0.22,
    })),
    { id: 'effect.inferno.skull-pulse', kind: 'pulse', x: 20, y: 10, radius: 92,
      color: 0xff3c00, alpha: 0.26, depth: 3.8, durationMs: 1600, amplitude: 0.3 },
    { id: 'effect.inferno.ember-rise', kind: 'ember-rise', x: 20, y: 12, width: 18, height: 14,
      color: 0xffb347, alpha: 0.58, depth: 4.2, count: 20, durationMs: 3800, amplitude: 24 },
    { id: 'effect.inferno.heat-haze', kind: 'mist', x: 20, y: 20, width: 20, height: 4,
      color: 0x6b2a18, alpha: 0.14, depth: 3.5, count: 4, durationMs: 7200, amplitude: 52 },
    { id: 'effect.inferno.lava-bubbles', kind: 'lava-bubbles',
      color: 0xff8a1c, alpha: 0.55, depth: 3.2, durationMs: 2400, count: 18, amplitude: 12 },
  ],
};
