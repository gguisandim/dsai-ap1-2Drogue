import type {
  ChapterVisualResources, StageAmbientAnimationDefinition, StageDecorationVisualDefinition,
  StageEffectDefinition, StagePresentationDefinition,
} from '../contracts';

const atlas = 'texture.clocktower.brass';
const tileset = 'tileset.clocktower.brass';
const theme = 'theme.clocktower.gears';
const environment = 'environment.clocktower.tower';
const audioProfile = 'audio.clocktower.mechanism';

function tile(frame: number, alternate: number) {
  return { textureId: atlas, frame, variants: [{ textureId: atlas, frame: alternate }] };
}

function prop(id: string, frame: number, layer: StageDecorationVisualDefinition['layer'], depth: number):
StageDecorationVisualDefinition {
  return { id: `clocktower.${id}`, textureId: atlas, frame, layer, depth };
}

const decorations = [
  prop('giant_gear', 6, 'terrain', 2.5),
  prop('small_gear', 7, 'terrain', 2.6),
  prop('pendulum', 8, 'foreground', 4.2),
  prop('clock_face', 9, 'foreground', 4.3),
  prop('chain', 10, 'terrain', 2.4),
  prop('brass_pipe', 11, 'terrain', 2.3),
  prop('oil_stain', 12, 'terrain', -0.5),
  prop('escape_wheel', 13, 'terrain', 2.7),
  prop('counterweight', 14, 'foreground', 4.2),
  prop('brass_valve', 15, 'terrain', 2.7),
];

export const CLOCKTOWER_VISUAL_RESOURCES: ChapterVisualResources = {
  textures: [{
    id: atlas, textureKey: 'clocktower_brass', frameWidth: 32, frameHeight: 32,
    frameCount: 16, sourceWidth: 128, sourceHeight: 128, pixelArt: true,
  }],
  tilesets: [{
    id: tileset, revision: 1, tileSize: 32,
    tiles: {
      floor: tile(0, 1), wall: tile(2, 3), pillar: tile(4, 5),
      water: { textureId: 'texture.legacy.water' },
      lava: { textureId: 'texture.legacy.lava' },
      exit: { textureId: 'texture.legacy.exit' },
      'locked-door': { textureId: atlas, frame: 10 },
      chest: { textureId: 'texture.legacy.chest' },
      spawn: tile(0, 1), boss: { textureId: atlas, frame: 9 },
    },
  }],
  themes: [{ id: theme, revision: 1, tilesetId: tileset, decorationIds: decorations.map(item => item.id) }],
  decorations,
  environments: [{
    id: environment, ambientColor: 0x3a2a1a, lightIntensity: 0.45,
    fog: { color: 0x221100, opacity: 0.35, depth: 3.5 },
  }],
  sounds: [
    { id: 'sound.clocktower.tick', kind: 'synth', waveform: 'square', frequency: 182, volume: 0.03 },
    { id: 'sound.clocktower.chime', kind: 'synth', waveform: 'sine', frequency: 330, volume: 0.038 },
    { id: 'sound.clocktower.drone', kind: 'synth', waveform: 'sawtooth', frequency: 48, volume: 0.026 },
  ],
  audioProfiles: [{
    id: audioProfile, masterVolume: 0.62,
    emitters: [
      { id: 'emitter.clocktower.face', soundId: 'sound.clocktower.chime', x: 20, y: 1, radius: 24 },
      { id: 'emitter.clocktower.west-gears', soundId: 'sound.clocktower.drone', x: 8, y: 6, radius: 15 },
      { id: 'emitter.clocktower.east-gears', soundId: 'sound.clocktower.drone', x: 32, y: 6, radius: 15 },
      { id: 'emitter.clocktower.pendulum', soundId: 'sound.clocktower.tick', x: 20, y: 6, radius: 18 },
    ],
  }],
};

const animations: readonly StageAmbientAnimationDefinition[] = [
  { id: 'animation.clocktower.giant-gear-west', kind: 'rotate', decorationId: 'clocktower.giant_gear',
    periodMs: 9000, amplitude: 360, phase: 0 },
  { id: 'animation.clocktower.giant-gear-east', kind: 'rotate', decorationId: 'clocktower.giant_gear',
    periodMs: 9000, amplitude: 360, phase: 0.25 },
  { id: 'animation.clocktower.small-gear', kind: 'rotate', decorationId: 'clocktower.small_gear',
    periodMs: 4500, amplitude: 360, phase: 0.5 },
  { id: 'animation.clocktower.pendulum', kind: 'swing', decorationId: 'clocktower.pendulum',
    periodMs: 2600, amplitude: 18, syncGroup: 'clocktower.escapement' },
  { id: 'animation.clocktower.clock-face', kind: 'flicker', decorationId: 'clocktower.clock_face',
    periodMs: 1800, amplitude: 0.1, phase: 0.35 },
  { id: 'animation.clocktower.chain', kind: 'bob', decorationId: 'clocktower.chain',
    periodMs: 3200, amplitude: 3, syncGroup: 'clocktower.escapement' },
  { id: 'animation.clocktower.escape-wheel', kind: 'rotate', decorationId: 'clocktower.escape_wheel',
    periodMs: 5200, amplitude: 360, phase: 0.6 },
  { id: 'animation.clocktower.counterweight', kind: 'bob', decorationId: 'clocktower.counterweight',
    periodMs: 4200, amplitude: 5, syncGroup: 'clocktower.escapement' },
  { id: 'animation.clocktower.brass-valve', kind: 'swing', decorationId: 'clocktower.brass_valve',
    periodMs: 3400, amplitude: 12, phase: 0.15 },
  { id: 'animation.clocktower.brass-pipe', kind: 'flicker', decorationId: 'clocktower.brass_pipe',
    periodMs: 2400, amplitude: 0.06, phase: 0.7 },
];

export const CLOCKTOWER_PRESENTATION: StagePresentationDefinition = {
  themeId: theme,
  environmentId: environment,
  audioProfileId: audioProfile,
  ambientBudget: 22,
  animations,
  effects: [
    { id: 'effect.clocktower.face-glow', kind: 'local-light', x: 20, y: 1, radius: 150,
      color: 0xf0d78c, falloff: 'soft', alpha: 0.34, depth: 3.6, durationMs: 2200, amplitude: 0.14 },
    { id: 'effect.clocktower.west-gear-glow', kind: 'local-light', x: 8, y: 6, radius: 108,
      color: 0xc39a4a, falloff: 'focused', alpha: 0.28, depth: 3.4, durationMs: 3000, amplitude: 0.2 },
    { id: 'effect.clocktower.east-gear-glow', kind: 'local-light', x: 32, y: 6, radius: 108,
      color: 0xc39a4a, falloff: 'focused', alpha: 0.28, depth: 3.4, durationMs: 3000, amplitude: 0.2 },
    { id: 'effect.clocktower.upper-mist', kind: 'mist', x: 8, y: 6, width: 6, height: 3,
      color: 0x8a6a3c, alpha: 0.12, depth: 3.5, count: 4, durationMs: 6200, amplitude: 34 },
    { id: 'effect.clocktower.lower-mist', kind: 'mist', x: 32, y: 20, width: 6, height: 3,
      color: 0x8a6a3c, alpha: 0.12, depth: 3.5, count: 4, durationMs: 6200, amplitude: 34 },
    { id: 'effect.clocktower.brass-dust', kind: 'fireflies', x: 20, y: 12, width: 24, height: 14,
      color: 0xe0bf72, alpha: 0.38, depth: 4.1, count: 16, durationMs: 4800, amplitude: 12 },
  ],
};
