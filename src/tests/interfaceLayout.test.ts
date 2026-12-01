import { listCatalogCreatures, listPlayableStageNpcs } from '../presentation/CatalogCharacters';
import { layoutButtonRow, layoutStack } from '../presentation/PanelLayout';

describe('shared interface layout', () => {
  it('keeps measured text, choices and the action inside the panel', () => {
    const heights = [28, 142, 39, 71, 48];
    const { height, tops } = layoutStack(heights, 24, 12);
    expect(tops[0]).toBe(24);
    heights.slice(0, -1).forEach((item, index) => {
      expect(tops[index] + item + 12).toBe(tops[index + 1]);
    });
    expect(tops[4] + heights[4] + 24).toBe(height);
  });

  it.each([4, 5])('keeps all %s actions within the inset row', count => {
    const rect = { x: 730, y: 171, width: 494, height: 38 };
    const buttons = layoutButtonRow(rect, count, 10);
    expect(buttons[0].x - buttons[0].width / 2).toBeCloseTo(rect.x);
    const last = buttons[count - 1];
    expect(last.x + last.width / 2).toBeCloseTo(rect.x + rect.width);
    buttons.slice(1).forEach((button, index) => {
      expect(button.x - button.width / 2 - (buttons[index].x + buttons[index].width / 2)).toBeCloseTo(10);
    });
  });

  it.each([320, 390, 640, 1024, 1280, 1920])('fits an action row in a %s px viewport', viewportWidth => {
    const bounds = { x: 24, y: 80, width: viewportWidth - 48, height: 40 };
    const buttons = layoutButtonRow(bounds, 5, 8);
    expect(buttons[0].x - buttons[0].width / 2).toBeCloseTo(bounds.x);
    const last = buttons[buttons.length - 1];
    expect(last.x + last.width / 2).toBeCloseTo(viewportWidth - 24);
    expect(buttons.every(button => button.width > 0 && button.height === bounds.height)).toBe(true);
  });

  it('lists registered NPCs by stable ID with their resolved character sprites', () => {
    const entries = listPlayableStageNpcs();
    expect(entries.map(entry => entry.name)).toEqual(expect.arrayContaining([
      'Guardião da Seiva', 'Vestígio Submerso', 'Maíra, Guardiã das Galerias', 'Iaraí, Cantora das Flores',
    ]));
    expect(new Set(entries.map(entry => entry.id)).size).toBe(entries.length);
    expect(entries.every(entry => entry.iconKey && entry.description && entry.subtitle.startsWith('NPC'))).toBe(true);
  });

  it('lists creatures and bosses with unique IDs only when used by loaded stages', () => {
    const entries = listCatalogCreatures();
    expect(entries.map(entry => entry.name)).toEqual(expect.arrayContaining([
      'Afinidade', 'Aplauso', 'Fortitudo', 'Sevido', 'Coração de Lastro', 'O Credor',
    ]));
    expect(new Set(entries.map(entry => entry.id)).size).toBe(entries.length);
    expect(new Set(entries.map(entry => entry.name)).size).toBe(entries.length);
    expect(entries.every(entry => entry.iconKey && entry.description)).toBe(true);
    expect(entries.some(entry => entry.name.endsWith('— Criatura'))).toBe(false);
    expect(entries.some(entry => entry.name === 'Jubileus')).toBe(false);
  });
});
