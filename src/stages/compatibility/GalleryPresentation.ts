import { createVerseVisualPack } from './VerseVisualPack';

export const GALLERY_VISUALS = createVerseVisualPack({
  section: 'gallery', ambientColor: 0x28203e, lightIntensity: 0.74, ambientBudget: 18,
  animations: [
    { id: 'animation.verse.gallery.lantern', kind: 'flicker', decorationId: 'verse.gallery.lamp',
      periodMs: 2100, amplitude: 0.18 },
  ],
  effects: [
    { id: 'effect.verse.gallery.west-arch', kind: 'local-light', x: 10, y: 6, radius: 149,
      color: 0xa398d9, falloff: 'soft', alpha: 0.38, depth: 3.5, durationMs: 3200 },
    { id: 'effect.verse.gallery.east-arch', kind: 'local-light', x: 33, y: 7, radius: 171,
      color: 0x81c4d5, falloff: 'focused', alpha: 0.33, depth: 3.5, durationMs: 2900, amplitude: 0.17 },
    { id: 'effect.verse.gallery.corridor', kind: 'mist', x: 19, y: 9, width: 11, height: 3,
      color: 0x81739c, count: 5, alpha: 0.21, depth: 3.4, durationMs: 7300, amplitude: 32 },
    { id: 'effect.verse.gallery.dust', kind: 'spirits', x: 31, y: 9, width: 12, height: 9,
      color: 0xafb2db, count: 12, alpha: 0.34, depth: 4.2, durationMs: 5800 },
  ],
});
