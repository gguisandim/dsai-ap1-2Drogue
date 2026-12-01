import { createHash } from 'node:crypto';
import { GameSessionService } from '../application/stages';
import { LEGACY_RESOLVED_STAGE_PRESENTATION } from '../stages';

// SHA-256 signatures from the approved LevelDefinitions in f10163b.
// The signature covers logical terrain, initial encounters, ambushes,
// items, exits and music. Environmental decorations can evolve separately.
const APPROVED_STAGE_SIGNATURES = [
  ['level_03_vigrid_streets', '42fb1c878e7b9903968da2256a34008295ddb076e7c7d781ee31444738a86270'],
  ['level_04_colosseum', '73500feef55c305b7734ea61554050f5a7d749e8193fd89bd2ff418c9b7bc451'],
  ['level_05_clocktower', '298cd5309018ee4800d12123a74af89babdbedf91630681c3e758d11a423ff0c'],
  ['level_06_inferno', 'd2469bde18731d7124707137064cb3a8d3651301e5f87e0b5baaa57a56f8e923'],
  ['level_07_witches_crypt', '28aed0e8d877451a602db668051ad56c19d4be18e82ae2ad200725801d5428b8'],
  ['level_09_limbo', '18281dbf89a703111f02105271beb1c16492e1dfd9ff27823e1319e89bfe5867'],
  ['level_10_ithavoll', '646bccc1a45ad5d14c86cf222c8192e87f2df122ffa2921d856b3580e5a3fcae'],
  ['verse_01_atrium', '6e472bd2a67aab10434d441a2c039f010820f0e53dcfacbd5d6667ece6391fff'],
  ['verse_02_galeria', 'cbb9e90a58ed44b19354051998c6f9667c9fff1217ea34679885058b59169051'],
  ['verse_03_santuario', '6bd442c48985b0ab202e04aef88da22ce3aeeb142731d740afc9742a9f133b20'],
] as const;

describe('modernized catalog compatibility', () => {
  const service = new GameSessionService();

  it('keeps the approved gameplay and opponent presentation in all ten stages', () => {
    const floorTextures: string[] = [];
    for (const [stageId, approvedSignature] of APPROVED_STAGE_SIGNATURES) {
      const entered = service.startIndividualStage(stageId);
      if (!entered.ok) throw new Error(`Could not load ${stageId}: ${entered.error.code}`);
      const { level, presentation } = entered.value.loadedStage;
      if (!presentation) throw new Error(`Missing stage art for ${stageId}`);
      const signature = createHash('sha256').update(JSON.stringify([
        level.tileMap, level.enemies, level.ambush ?? [], level.items, level.exits ?? [], level.music,
      ])).digest('hex');
      expect({ stageId, signature }).toEqual({ stageId, signature: approvedSignature });
      expect(presentation.enemySprites).toEqual(LEGACY_RESOLVED_STAGE_PRESENTATION.enemySprites);
      floorTextures.push(presentation.tiles.floor.textureKey);
    }
    expect(floorTextures).not.toContain(LEGACY_RESOLVED_STAGE_PRESENTATION.tiles.floor.textureKey);
    expect(new Set(floorTextures).size).toBe(APPROVED_STAGE_SIGNATURES.length);
  });
});
