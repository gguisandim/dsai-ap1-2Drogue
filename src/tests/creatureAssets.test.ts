import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {
  CREATURE_ANIMATION_ROWS,
  CREATURE_ASSETS,
  CREATURE_ASSET_ORIGIN,
} from '../presentation/assets/creatureAssetCatalog';
import {
  CORACAO_CORROMPIDO_STAGE_ID,
  IGAPO_DAS_MEMORIAS_STAGE_ID,
  StageLoader,
  StageRegistry,
  WORLD_ROOT_STAGE_ID,
  registerCampaignChapters,
  registerLegacyStages,
} from '../stages';

const ASSET_ROOT = path.resolve(__dirname, '..', 'assets', 'creatures');

interface DecodedPng {
  readonly width: number;
  readonly height: number;
  readonly rgba: Uint8Array;
}

function paeth(left: number, up: number, upperLeft: number): number {
  const estimate = left + up - upperLeft;
  const leftDistance = Math.abs(estimate - left);
  const upDistance = Math.abs(estimate - up);
  const upperLeftDistance = Math.abs(estimate - upperLeft);
  if (leftDistance <= upDistance && leftDistance <= upperLeftDistance) return left;
  if (upDistance <= upperLeftDistance) return up;
  return upperLeft;
}

function decodeRgbaPng(file: string): DecodedPng {
  const png = fs.readFileSync(file);
  expect(png.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  expect(png[24]).toBe(8);
  expect(png[25]).toBe(6);
  expect(png[28]).toBe(0);

  const idat: Buffer[] = [];
  for (let offset = 8; offset < png.length;) {
    const length = png.readUInt32BE(offset);
    const type = png.subarray(offset + 4, offset + 8).toString('ascii');
    if (type === 'IDAT') idat.push(png.subarray(offset + 8, offset + 8 + length));
    offset += 12 + length;
  }
  const filtered = zlib.inflateSync(Buffer.concat(idat));
  const stride = width * 4;
  const rgba = new Uint8Array(stride * height);
  let input = 0;
  for (let y = 0; y < height; y += 1) {
    const filter = filtered[input++];
    for (let x = 0; x < stride; x += 1) {
      const raw = filtered[input++];
      const index = y * stride + x;
      const left = x >= 4 ? rgba[index - 4] : 0;
      const up = y > 0 ? rgba[index - stride] : 0;
      const upperLeft = x >= 4 && y > 0 ? rgba[index - stride - 4] : 0;
      const predictor = filter === 0 ? 0
        : filter === 1 ? left
          : filter === 2 ? up
            : filter === 3 ? Math.floor((left + up) / 2)
              : filter === 4 ? paeth(left, up, upperLeft)
                : (() => { throw new Error(`Unsupported PNG filter ${filter}.`); })();
      rgba[index] = (raw + predictor) & 0xff;
    }
  }
  return { width, height, rgba };
}

function alphaAt(image: DecodedPng, x: number, y: number): number {
  return image.rgba[(y * image.width + x) * 4 + 3];
}

function registry(): StageRegistry {
  const value = new StageRegistry();
  registerLegacyStages(value);
  registerCampaignChapters(value);
  return value;
}

function enemyTextureKeys(stageId: string): Readonly<Record<string, string>> {
  const result = new StageLoader(registry()).load({
    stageId,
    runId: `run.creature-assets.${stageId}`,
    runSeed: 'seed.creature-assets',
  });
  if (!result.ok || !result.value.presentation) throw new Error(`Failed to load ${stageId}.`);
  return Object.fromEntries(Object.entries(result.value.presentation.enemySprites)
    .map(([role, sprite]) => [role, sprite.textureKey]));
}

describe('regional creature asset pipeline', () => {
  it('keeps six unique, locally documented 4x3 sheets with stable hashes and alpha', () => {
    expect(CREATURE_ASSETS).toHaveLength(6);
    expect(new Set(CREATURE_ASSETS.map(asset => asset.textureKey)).size).toBe(6);
    expect(CREATURE_ASSET_ORIGIN.sourceUrl).toBe('src/assets/creatures/README.md');
    const readme = fs.readFileSync(path.join(ASSET_ROOT, 'README.md'), 'utf8');

    CREATURE_ASSETS.forEach(asset => {
      const file = path.join(ASSET_ROOT, ...asset.fileName.split('/'));
      expect(fs.existsSync(file)).toBe(true);
      const bytes = fs.readFileSync(file);
      expect(crypto.createHash('sha256').update(bytes).digest('hex')).toBe(asset.sha256);
      expect(readme).toContain(asset.fileName);
      expect(readme).toContain(asset.sha256);
      expect(asset).toMatchObject({
        width: 512, height: 342, frameWidth: 128, frameHeight: 114, frameCount: 12,
        originId: CREATURE_ASSET_ORIGIN.id,
      });

      const image = decodeRgbaPng(file);
      expect(image).toMatchObject({ width: 512, height: 342 });
      for (let row = 0; row < 3; row += 1) {
        for (let column = 0; column < 4; column += 1) {
          let visiblePixels = 0;
          for (let y = 0; y < 114; y += 1) {
            for (let x = 0; x < 128; x += 1) {
              if (alphaAt(image, column * 128 + x, row * 114 + y) > 8) visiblePixels += 1;
            }
          }
          expect(visiblePixels).toBeGreaterThan(1000);
          for (let x = 0; x < 128; x += 1) {
            expect(alphaAt(image, column * 128 + x, row * 114)).toBe(0);
            expect(alphaAt(image, column * 128 + x, row * 114 + 113)).toBe(0);
          }
          for (let y = 0; y < 114; y += 1) {
            expect(alphaAt(image, column * 128, row * 114 + y)).toBe(0);
            expect(alphaAt(image, column * 128 + 127, row * 114 + y)).toBe(0);
          }
        }
      }
    });
  });

  it('declares the three supported animation rows for every sheet', () => {
    expect(CREATURE_ANIMATION_ROWS).toEqual([
      { action: 'walk', start: 0, end: 3, frameRate: 8, repeat: -1 },
      { action: 'attack', start: 4, end: 7, frameRate: 11, repeat: 0 },
      { action: 'hurt', start: 8, end: 11, frameRate: 10, repeat: 0 },
    ]);
    CREATURE_ASSETS.forEach(asset => {
      expect(asset.frameCount).toBe(CREATURE_ANIMATION_ROWS.length * 4);
      CREATURE_ANIMATION_ROWS.forEach(animation => {
        expect(`${asset.textureKey}_${animation.action}`).toMatch(/^creature_[a-z_]+_(walk|attack|hurt)$/);
      });
    });
  });

  it('maps common enemies to region-specific silhouettes without changing archetypes', () => {
    expect(enemyTextureKeys(WORLD_ROOT_STAGE_ID)).toMatchObject({
      affinity: 'creature_raiz_cipo', applaud: 'creature_raiz_broto',
    });
    expect(enemyTextureKeys(IGAPO_DAS_MEMORIAS_STAGE_ID)).toMatchObject({
      affinity: 'creature_igapo_afogado', applaud: 'creature_igapo_lanternario',
    });
    expect(enemyTextureKeys(CORACAO_CORROMPIDO_STAGE_ID)).toMatchObject({
      affinity: 'creature_coracao_estilhado', applaud: 'creature_coracao_oraculo',
    });
  });

  it('preserves the three original generic sheets as compatible references', () => {
    for (const fileName of ['enemy_melee.png', 'enemy_ranged.png', 'boss_guardian.png']) {
      expect(fs.existsSync(path.resolve(__dirname, '..', 'assets', 'animations', fileName))).toBe(true);
    }
  });
});
