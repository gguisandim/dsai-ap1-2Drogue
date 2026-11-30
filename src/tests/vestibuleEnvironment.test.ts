import { GameSessionService } from '../application/stages';
import { LEVEL_01_VESTIBULE } from '../data/LevelData';
import { composeEnvironmentalDecorations } from '../data/composeEnvironmentalDecorations';
import { composeVestibuleDecorations, VESTIBULE_LANTERN } from '../data/VestibuleEnvironment';

describe('Vestibule environmental presentation', () => {
  it('restricts regional placement to orthogonal neighbors of the selected tile types', () => {
    const map = [[0, 1, 0], [0, 0, 0]];
    const region = {
      id: 'hall',
      bounds: [0, 0, 2, 1] as const,
      tiles: [0],
      adjacentTo: [1],
      props: [{ type: 'lamp' }],
    };
    const reserved = [{ x: 0, y: 0 }, { x: 2, y: 0 }];
    expect(composeEnvironmentalDecorations(map, [region], reserved))
      .toEqual([{ type: 'lamp', x: 1, y: 1 }]);
    expect(() => composeEnvironmentalDecorations(map, [region], [...reserved, { x: 1, y: 1 }]))
      .toThrow('Insufficient eligible decoration tiles');
  });

  it('preserves authored props and avoids actors, patrols, waves and items', () => {
    const level = LEVEL_01_VESTIBULE;
    const authored = level.decorations.filter(({ type }) => !type.startsWith('vestibule.'));
    const additions = level.decorations.filter(({ type }) => type.startsWith('vestibule.'));
    const actors = [...level.enemies, ...(level.waves ?? []).flatMap(wave => wave.enemies)];
    const occupied = [...actors, ...actors.flatMap(actor => actor.patrol ?? []), ...level.items, ...authored];

    expect(composeVestibuleDecorations({ ...level, decorations: authored })).toEqual(level.decorations);
    expect(additions).toHaveLength(12);
    expect(new Set(additions.map(({ x, y }) => `${x}:${y}`)).size).toBe(12);
    for (const { x, y } of additions) {
      expect(occupied.some(point => point.x === x && point.y === y)).toBe(false);
    }
  });

  it('resolves the decorative atlas, anchored lighting and Puny animations in the selector loader', () => {
    const service = new GameSessionService();
    const result = service.startIndividualStage(LEVEL_01_VESTIBULE.id);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const { presentation, level } = result.value.loadedStage;
    expect(presentation?.themeId).toBe('theme.vestibule.cathedral');
    expect(level.tileMap).toEqual(LEVEL_01_VESTIBULE.tileMap);
    expect(level.enemies).toEqual(LEVEL_01_VESTIBULE.enemies);
    expect(level.waves).toEqual(LEVEL_01_VESTIBULE.waves);
    expect(presentation?.tiles.floor.textureKey).toBe('vestibule_cathedral');
    for (const decoration of level.decorations) {
      expect(presentation?.decorations[decoration.type]?.textureKey).toBe('vestibule_cathedral');
    }
    const lamps = level.decorations.filter(({ type }) => type === VESTIBULE_LANTERN);
    const lights = presentation?.effects.filter(({ kind }) => kind === 'local-light');
    expect(lights?.map(({ x, y }) => ({ x, y }))).toEqual(lamps.map(({ x, y }) => ({ x, y })));
    expect(presentation?.enemySprites.affinity.animations).toEqual({
      walk: 'puny_warrior_walk', attack: 'puny_warrior_attack',
      hurt: 'puny_warrior_hurt', death: 'passage_warrior_death',
    });
    expect(service.registry.get('level_02_nave')?.manifest.presentation).toBeUndefined();
  });
});
