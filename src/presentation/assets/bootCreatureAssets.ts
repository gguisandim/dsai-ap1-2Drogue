import type Phaser from 'phaser';
import { CREATURE_ANIMATION_ROWS, CREATURE_ASSETS } from './creatureAssetCatalog';

const assetUrl = (fileName: string): string =>
  new URL(`../../assets/creatures/${fileName}`, import.meta.url).href;

export function preloadCreatureAssets(scene: Phaser.Scene): void {
  CREATURE_ASSETS.forEach(asset => scene.load.spritesheet(
    asset.textureKey,
    assetUrl(asset.fileName),
    { frameWidth: asset.frameWidth, frameHeight: asset.frameHeight },
  ));
}

export function createCreatureAnimations(scene: Phaser.Scene): void {
  CREATURE_ASSETS.forEach(asset => {
    CREATURE_ANIMATION_ROWS.forEach(animation => {
      const key = `${asset.textureKey}_${animation.action}`;
      if (scene.anims.exists(key)) return;
      scene.anims.create({
        key,
        frames: scene.anims.generateFrameNumbers(asset.textureKey, {
          start: animation.start,
          end: animation.end,
        }),
        frameRate: animation.frameRate,
        repeat: animation.repeat,
      });
    });
  });
}
