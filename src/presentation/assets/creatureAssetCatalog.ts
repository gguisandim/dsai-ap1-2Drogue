export const CREATURE_ASSET_ORIGIN = Object.freeze({
  id: 'origin.umbra.creatures.imagegen',
  pack: 'Criaturas regionais do Umbra Trail — etapa 1',
  author: 'OpenAI ImageGen sob direção do projeto',
  license: 'asset gerado para o projeto; sem material de terceiro declarado',
  sourceUrl: 'src/assets/creatures/README.md',
});

export interface CreatureAssetEntry {
  readonly id: string;
  readonly textureKey: string;
  readonly fileName: string;
  readonly width: 512;
  readonly height: 342;
  readonly frameWidth: 128;
  readonly frameHeight: 114;
  readonly frameCount: 12;
  readonly originId: typeof CREATURE_ASSET_ORIGIN.id;
  readonly sha256: string;
  readonly region: 'floresta' | 'igapo' | 'coracao';
  readonly role: 'melee' | 'ranged';
  readonly usage: string;
}

export const CREATURE_ANIMATION_ROWS = Object.freeze([
  Object.freeze({ action: 'walk' as const, start: 0, end: 3, frameRate: 8, repeat: -1 }),
  Object.freeze({ action: 'attack' as const, start: 4, end: 7, frameRate: 11, repeat: 0 }),
  Object.freeze({ action: 'hurt' as const, start: 8, end: 11, frameRate: 10, repeat: 0 }),
]);

const creature = (
  value: Omit<CreatureAssetEntry, 'width' | 'height' | 'frameWidth' |
    'frameHeight' | 'frameCount' | 'originId'>,
): CreatureAssetEntry => Object.freeze({
  ...value,
  width: 512,
  height: 342,
  frameWidth: 128,
  frameHeight: 114,
  frameCount: 12,
  originId: CREATURE_ASSET_ORIGIN.id,
});

export const CREATURE_ASSETS: readonly CreatureAssetEntry[] = Object.freeze([
  creature({
    id: 'asset.creature.floresta.raiz-cipo', textureKey: 'creature_raiz_cipo',
    fileName: 'floresta/raiz-cipo.png', region: 'floresta', role: 'melee',
    sha256: '970a0673cbc13e641e64faa127aad7a5af3665bad91ac4c4f30ffb1ed9a70707',
    usage: 'Criatura comum de raízes, musgo e seiva para combate corpo a corpo.',
  }),
  creature({
    id: 'asset.creature.floresta.raiz-broto', textureKey: 'creature_raiz_broto',
    fileName: 'floresta/raiz-broto.png', region: 'floresta', role: 'ranged',
    sha256: '1508b2213e90b43bca0830e2c94356c804d00e1da9de88649f18597fbacb6430',
    usage: 'Criatura comum de caule e vagens para ataques à distância.',
  }),
  creature({
    id: 'asset.creature.igapo.afogado', textureKey: 'creature_igapo_afogado',
    fileName: 'igapo/igapo-afogado.png', region: 'igapo', role: 'melee',
    sha256: '8d2613e72d5992abac01023b2e93e97c7ef0f203fd073e49d9459612724e6ff7',
    usage: 'Criatura comum de madeira encharcada e algas para combate corpo a corpo.',
  }),
  creature({
    id: 'asset.creature.igapo.lanternario', textureKey: 'creature_igapo_lanternario',
    fileName: 'igapo/igapo-lanternario.png', region: 'igapo', role: 'ranged',
    sha256: '969e23e06823e2f7edd910c83f28f989a3604023a8f9d89e1f22d23089b18131',
    usage: 'Criatura flutuante de raízes e memória aquática para ataques à distância.',
  }),
  creature({
    id: 'asset.creature.coracao.estilhado', textureKey: 'creature_coracao_estilhado',
    fileName: 'coracao/coracao-estilhado.png', region: 'coracao', role: 'melee',
    sha256: '02f39cf5a58064b6cd77419c0bb4f264ced0e9c90feff22c3566f908ed890625',
    usage: 'Massa de raízes fragmentadas e núcleo corrompido para combate corpo a corpo.',
  }),
  creature({
    id: 'asset.creature.coracao.oraculo', textureKey: 'creature_coracao_oraculo',
    fileName: 'coracao/coracao-oraculo.png', region: 'coracao', role: 'ranged',
    sha256: '1877291c0fe8dfc7b6df7044f88d1e8c1da0d6ec4e8da88348460fcdab5fe7e7',
    usage: 'Oráculo de raízes quebradas e núcleo exposto para ataques à distância.',
  }),
]);

export function creatureAssetByTextureKey(textureKey: string): CreatureAssetEntry | undefined {
  return CREATURE_ASSETS.find(asset => asset.textureKey === textureKey);
}
