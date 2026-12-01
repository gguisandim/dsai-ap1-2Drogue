import { createVerseVisualPack } from './VerseVisualPack';

export const SANCTUARY_VISUALS = createVerseVisualPack({
  section: 'sanctuary', ambientColor: 0x282725, lightIntensity: 0.78, ambientBudget: 20,
  animations: [
    { id: 'animation.verse.sanctuary.lamp', kind: 'flicker', decorationId: 'verse.sanctuary.lamp',
      periodMs: 2550, amplitude: 0.19 },
  ],
  effects: [
    { id: 'effect.verse.sanctuary.portal', kind: 'local-light', x: 8, y: 8, radius: 155,
      color: 0x75c7a3, falloff: 'soft', alpha: 0.35, depth: 3.5, durationMs: 3700 },
    { id: 'effect.verse.sanctuary.altar', kind: 'local-light', x: 34, y: 6, radius: 157,
      color: 0xf1c26e, falloff: 'focused', alpha: 0.48, depth: 3.5, durationMs: 3200, amplitude: 0.22 },
    { id: 'effect.verse.sanctuary.incense', kind: 'mist', x: 18, y: 9, width: 12, height: 3,
      color: 0x719a89, count: 5, alpha: 0.16, depth: 3.4, durationMs: 8600, amplitude: 32 },
    { id: 'effect.verse.sanctuary.embers', kind: 'spirits', x: 30, y: 5, width: 8, height: 9,
      color: 0xe9bb78, count: 11, alpha: 0.39, depth: 4.2, durationMs: 6400 },
  ],
});
