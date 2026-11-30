import { LEVEL_01_VESTIBULE } from '../../data/LevelData';
import { VESTIBULE_LANTERN, VESTIBULE_SEAL } from '../../data/VestibuleEnvironment';
import type {
  ChapterVisualResources,
  StageDecorationVisualDefinition,
  StageEffectDefinition,
  StagePresentationDefinition,
} from '../contracts';
import { legacyPunyEnemy, legacyPunyTexture } from './LegacyPunyAppearance';

const atlas = 'texture.vestibule.cathedral';
const tileset = 'tileset.vestibule.cathedral';
const theme = 'theme.vestibule.cathedral';
const environment = 'environment.vestibule.cathedral';

function tile(frame: number, alternate: number) {
  return { textureId: atlas, frame, variants: [{ textureId: atlas, frame: alternate }] };
}

function prop(id: string, frame: number, layer: StageDecorationVisualDefinition['layer'], depth: number):
StageDecorationVisualDefinition {
  return { id, textureId: atlas, frame, layer, depth, scaleClass: 'prop' };
}

const decorations = [
  prop('candelabra', 6, 'foreground', 4.1),
  prop('broken_pew', 7, 'terrain', 3.1),
  prop('stained_glass_shard', 8, 'terrain', 2.2),
  prop('gargoyle_statue', 9, 'foreground', 4.1),
  prop('blood_stain', 10, 'terrain', 2.2),
  prop('torch_sconce', 6, 'foreground', 4.1),
  prop(VESTIBULE_LANTERN, 6, 'foreground', 4.1),
  prop(VESTIBULE_SEAL, 11, 'terrain', 2.3),
];

const sentinel = legacyPunyEnemy('vestibule', 'sentinel', 'warrior', 0xe4d0ad);
const watcher = legacyPunyEnemy('vestibule', 'watcher', 'archer', 0xc8b5e0);

export const VESTIBULE_VISUAL_RESOURCES: ChapterVisualResources = {
  textures: [
    { id: atlas, textureKey: 'vestibule_cathedral', frameWidth: 32, frameHeight: 32, frameCount: 12, sourceWidth: 128, sourceHeight: 96, pixelArt: true },
    legacyPunyTexture('vestibule', 'warrior'),
    legacyPunyTexture('vestibule', 'archer'),
  ],
  tilesets: [{
    id: tileset,
    revision: 1,
    tileSize: 32,
    tiles: {
      floor: tile(0, 1),
      wall: tile(2, 3),
      pillar: tile(4, 5),
      water: { textureId: 'texture.legacy.water' },
      lava: { textureId: 'texture.legacy.lava' },
      exit: { textureId: 'texture.legacy.exit', tint: 0xe8c89b },
      'locked-door': tile(2, 3),
      chest: { textureId: 'texture.legacy.chest' },
      spawn: tile(0, 1),
      boss: tile(0, 1),
    },
  }],
  themes: [{ id: theme, revision: 1, tilesetId: tileset, decorationIds: decorations.map(decoration => decoration.id) }],
  decorations,
  sprites: [sentinel, watcher],
  environments: [{ id: environment, ambientColor: 0x322741, lightIntensity: 0.78 }],
};

const lanternLights = LEVEL_01_VESTIBULE.decorations
  .filter(({ type }) => type === VESTIBULE_LANTERN)
  .map(({ x, y }): StageEffectDefinition => ({
    id: `effect.vestibule.lantern.${x}.${y}`,
    kind: 'local-light',
    x,
    y,
    color: 0xe7ad68,
    alpha: 0.20,
    radius: 46,
    depth: 3.4,
    durationMs: 2450,
  }));

export const VESTIBULE_PRESENTATION: StagePresentationDefinition = {
  themeId: theme,
  environmentId: environment,
  enemySprites: { affinity: sentinel.id, applaud: watcher.id, ranged: watcher.id, miniboss: sentinel.id },
  effects: [
    ...lanternLights,
    { id: 'effect.vestibule.incense', kind: 'spirits', x: 17, y: 13, width: 8, height: 7, count: 8, color: 0xb995d8, alpha: 0.24, depth: 3.6, durationMs: 4400 },
  ],
};
