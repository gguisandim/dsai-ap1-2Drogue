import type { StageSpriteDefinition, StageVisualTextureDefinition } from '../contracts';

type PunyModel = 'warrior' | 'archer';

export function legacyPunyTexture(scope: string, model: PunyModel): StageVisualTextureDefinition {
  return {
    id: `texture.${scope}.${model}`,
    textureKey: `puny_${model}_128`,
    frameWidth: 128,
    frameHeight: 114,
    frameCount: 12,
  };
}

export function legacyPunyEnemy(
  scope: string,
  role: string,
  model: PunyModel,
  tint: number,
): StageSpriteDefinition {
  return {
    id: `sprite.${scope}.${role}`,
    textureId: `texture.${scope}.${model}`,
    tint,
    scaleClass: 'character',
    animations: {
      walk: `puny_${model}_walk`,
      attack: `puny_${model}_attack`,
      hurt: `puny_${model}_hurt`,
      death: `passage_${model}_death`,
    },
  };
}
