import type Phaser from 'phaser';
import type { StageDecorationOcclusion } from '../../stages/contracts';

export interface OcclusionFocus {
  readonly x: number;
  readonly y: number;
  readonly depth: number;
}

export function isOccluding(
  bounds: { left: number; right: number; top: number; bottom: number },
  footY: number,
  focus: OcclusionFocus,
): boolean {
  return focus.x >= bounds.left && focus.x <= bounds.right &&
    focus.y >= bounds.top && focus.y <= bounds.bottom && focus.y < footY;
}

export function stepOcclusion(current: number, target: number, deltaMs: number, fadeMs: number): number {
  const step = Math.max(0, deltaMs) / fadeMs;
  return current < target ? Math.min(target, current + step) : Math.max(target, current - step);
}

export function bindForegroundOcclusion(
  scene: Phaser.Scene,
  image: Phaser.GameObjects.Image,
  rule: StageDecorationOcclusion,
  getFocus: () => OcclusionFocus | undefined,
): void {
  const baseAlpha = image.alpha;
  const baseDepth = image.depth;
  let opacity = 1;
  const update = (_time: number, delta: number): void => {
    const focus = getFocus();
    const occluding = focus !== undefined && isOccluding(image.getBounds(), image.y, focus);
    const target = occluding ? 0 : 1;
    if (opacity !== target) {
      opacity = stepOcclusion(opacity, target, delta, rule.fadeMs);
      image.setAlpha(baseAlpha * (rule.minimumAlpha + (1 - rule.minimumAlpha) * opacity));
    }
    const depth = focus === undefined ? baseDepth
      : image.y > focus.y ? Math.max(baseDepth, focus.depth + 0.1)
        : Math.min(baseDepth, focus.depth - 0.1);
    if (image.depth !== depth) image.setDepth(depth);
  };
  scene.events.on('update', update);
  image.once('destroy', () => scene.events.off('update', update));
}
