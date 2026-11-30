import type Phaser from 'phaser';
import type { ResolvedStageEffect } from '../../stages';

interface Bounds {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

export type AmbientObject = Phaser.GameObjects.Image | Phaser.GameObjects.Shape;

/** Stable author priority applies only to effects near the camera. */
export function selectAmbientEffects(
  bounds: readonly Bounds[],
  viewport: Bounds,
  budget: number,
): readonly number[] {
  const selected: number[] = [];
  for (let index = 0; index < bounds.length && selected.length < budget; index++) {
    const item = bounds[index];
    if (item.left <= viewport.right && item.right >= viewport.left &&
        item.top <= viewport.bottom && item.bottom >= viewport.top) selected.push(index);
  }
  return selected;
}

export function createGradientLight(
  scene: Phaser.Scene,
  x: number,
  y: number,
  effect: ResolvedStageEffect,
): Phaser.GameObjects.Image {
  const key = `stage_ambient_gradient_${effect.falloff}`;
  if (!scene.textures.exists(key)) {
    const radius = 64;
    const texture = scene.textures.createCanvas(key, radius * 2, radius * 2);
    if (!texture) throw new Error(`Could not allocate ambient texture ${key}`);
    const context = texture.getContext();
    const gradient = context.createRadialGradient(radius, radius, 0, radius, radius, radius);
    gradient.addColorStop(0, '#fff');
    gradient.addColorStop(0.45, effect.falloff === 'soft' ? '#ffffff80' : '#ffffff40');
    gradient.addColorStop(1, '#ffffff00');
    context.fillStyle = gradient;
    context.fillRect(0, 0, radius * 2, radius * 2);
    texture.refresh();
  }
  const diameter = (effect.radius ?? 24) * 2;
  return scene.add.image(x, y, key).setDisplaySize(diameter, diameter)
    .setTint(effect.color).setAlpha(effect.alpha).setDepth(effect.depth);
}

export function manageAmbientEffects(
  scene: Phaser.Scene,
  objects: readonly AmbientObject[],
  budget: number,
): void {
  if (!objects.length) return;
  const entries = objects.map(object => {
    const tweens = scene.tweens.getTweensOf(object);
    object.setVisible(false);
    tweens.forEach(tween => tween.pause());
    return { object, tweens };
  });
  let nextUpdate = 0;
  const update = (now: number): void => {
    if (now < nextUpdate) return;
    nextUpdate = now + 100;
    const view = scene.cameras.main.worldView;
    if (view.width === 0 || view.height === 0) return;
    const padding = 64;
    const active = new Set(selectAmbientEffects(objects.map(object => object.getBounds()), {
      left: view.left - padding, top: view.top - padding,
      right: view.right + padding, bottom: view.bottom + padding,
    }, budget));
    entries.forEach(({ object, tweens }, index) => {
      const visible = active.has(index);
      if (object.visible === visible) return;
      object.setVisible(visible);
      tweens.forEach(tween => visible ? tween.resume() : tween.pause());
    });
  };
  const stop = () => scene.events.off('update', update);
  scene.events.on('update', update);
  objects[0].once('destroy', stop);
}
