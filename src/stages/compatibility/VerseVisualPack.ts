import type { ChapterVisualResources, StagePresentationDefinition } from '../contracts';

interface VerseVisualPackOptions {
  readonly section: string;
  readonly ambientColor: number;
  readonly lightIntensity: number;
  readonly ambientBudget: number;
  readonly effects: NonNullable<StagePresentationDefinition['effects']>;
  readonly animations: NonNullable<StagePresentationDefinition['animations']>;
}

export function createVerseVisualPack(options: VerseVisualPackOptions): {
  readonly resources: ChapterVisualResources;
  readonly presentation: StagePresentationDefinition;
} {
  const scope = `verse.${options.section}`;
  const textureId = `texture.${scope}.stone`;
  const tilesetId = `tileset.${scope}.stone`;
  const themeId = `theme.${scope}.chambers`;
  const environmentId = `environment.${scope}.chambers`;
  const frame = (index: number) => ({ textureId, frame: index });
  const floor = { ...frame(0), variants: [frame(1)] };
  const wall = { ...frame(2), variants: [frame(3)] };
  const decorations: NonNullable<ChapterVisualResources['decorations']> = [
    { id: `${scope}.lamp`, ...frame(5), layer: 'foreground', depth: 4.1 },
    { id: `${scope}.inscription`, ...frame(6), layer: 'terrain', depth: 2.2 },
    { id: `${scope}.monument`, ...frame(7), layer: 'terrain', depth: 2.4 },
  ];
  return {
    resources: {
      textures: [{ id: textureId, textureKey: `verse_${options.section}_stone`,
        frameWidth: 32, frameHeight: 32, frameCount: 8, sourceWidth: 128, sourceHeight: 64, pixelArt: true }],
      tilesets: [{ id: tilesetId, revision: 1, tileSize: 32, tiles: {
        floor, wall, pillar: frame(4), water: { textureId: 'texture.legacy.water' },
        lava: { textureId: 'texture.legacy.lava' }, exit: { textureId: 'texture.legacy.exit' },
        'locked-door': wall, chest: { textureId: 'texture.legacy.chest' }, spawn: floor, boss: floor,
      } }],
      themes: [{ id: themeId, revision: 1, tilesetId, decorationIds: decorations.map(item => item.id) }],
      decorations,
      environments: [{ id: environmentId, ambientColor: options.ambientColor, lightIntensity: options.lightIntensity }],
    },
    presentation: {
      themeId, environmentId, ambientBudget: options.ambientBudget,
      effects: options.effects, animations: options.animations,
    },
  };
}
