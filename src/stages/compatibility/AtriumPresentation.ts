import { createVerseVisualPack } from './VerseVisualPack';

export const ATRIUM_VISUALS = createVerseVisualPack({
  section: 'atrium', ambientColor: 0x233d39, lightIntensity: 0.8, ambientBudget: 18,
  animations: [
    { id: 'animation.verse.atrium.copper-lamp', kind: 'flicker', decorationId: 'verse.atrium.lamp',
      periodMs: 1600, amplitude: 0.24 },
  ],
  effects: [
    { id: 'effect.verse.atrium.west-vault', kind: 'local-light', x: 6, y: 5, radius: 160,
      color: 0x9ddac0, falloff: 'soft', alpha: 0.26, depth: 3.5, durationMs: 2700 },
    { id: 'effect.verse.atrium.memorial', kind: 'local-light', x: 25, y: 7, radius: 185,
      color: 0xf8c67a, falloff: 'soft', alpha: 0.38, depth: 3.5, durationMs: 3300, amplitude: 0.14 },
    { id: 'effect.verse.atrium.dust', kind: 'fireflies', x: 25, y: 8, width: 10, height: 8,
      color: 0xa3d4bd, count: 13, alpha: 0.4, depth: 4.2, durationMs: 4100 },
  ],
});
