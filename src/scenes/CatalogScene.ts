import Phaser from 'phaser';
import { CLASS_DATABASE, PLAYER_CLASS_ORDER } from '../data/ClassDatabase';
import { WEAPON_DATABASE, WeaponDefinition } from '../data/WeaponDatabase';
import { getWeaponPresentation } from '../data/WeaponPresentation';
import { createForestMenuBackdrop } from '../presentation/ForestMenuBackdrop';
import { createPanelButton, MENU_PANEL } from '../presentation/PanelButton';
import { layoutButtonRow, layoutStack } from '../presentation/PanelLayout';
import { listCatalogCreatures, listPlayableStageNpcs } from '../presentation/CatalogCharacters';

type Tab = 'mobs' | 'players' | 'npcs' | 'weapons';
const PAGE_SIZE = 10;

interface CatalogEntry {
  name: string;
  subtitle: string;
  description: string;
  lore?: string;
  iconKey?: string;
  iconFrame?: string | number;
  tint?: number;
}

export class CatalogScene extends Phaser.Scene {
  private tab: Tab = 'mobs';
  private rows: Phaser.GameObjects.GameObject[] = [];
  private detailGroup?: Phaser.GameObjects.Container;
  private page = 0;
  private entries: CatalogEntry[] = [];

  constructor() {
    super('CatalogScene');
  }

  public create(): void {
    createForestMenuBackdrop(this);
    this.add.text(640, 50, 'CATÁLOGO', {
      fontFamily: 'Courier New, monospace', fontSize: '40px', color: '#f6d77a', fontStyle: 'bold',
    }).setOrigin(0.5);

    const tabs = [['CRIATURAS', 'mobs'], ['PERSONAGENS', 'players'], ['NPCs', 'npcs'], ['ARMAS', 'weapons']] as const;
    const row = layoutButtonRow({ x: 152, y: 93, width: 976, height: 44 }, tabs.length, 16);
    tabs.forEach(([label, tab], index) => {
      const { x, y, width } = row[index];
      this.createTabButton(x, y, width, label, tab);
    });

    createPanelButton(this, 640, 675, 180, 38, 'VOLTAR', () => this.scene.start('MenuScene'));

    this.entries = this.getEntries();
    this.renderRows();
  }

  private createTabButton(x: number, y: number, width: number, label: string, tab: Tab): void {
    const button = createPanelButton(this, x, y, width, 44, label, () => {
      this.tab = tab;
      this.page = 0;
      this.scene.restart();
    });
    if (tab === this.tab) button.text.setColor('#f6d77a');
  }

  private getEntries(): CatalogEntry[] {
    if (this.tab === 'npcs') return listPlayableStageNpcs();
    if (this.tab === 'mobs') return listCatalogCreatures();
    if (this.tab === 'players') {
      return PLAYER_CLASS_ORDER.map(id => {
        const c = CLASS_DATABASE[id];
        return {
          name: c.name,
          subtitle: `${c.title} — ${c.weaponName}`,
          description: `${c.description}\n\nEspecial: ${c.specialName}\n${c.specialDescription}`,
          iconKey: `class_${id}_woman`,
        };
      });
    }
    return Object.values(WEAPON_DATABASE).map((w: WeaponDefinition) => {
      const presentation = getWeaponPresentation(w);
      return {
        name: presentation.name,
        subtitle: `${presentation.title} — ${presentation.category}`,
        description: `${presentation.description}\n\nDano base: ${w.baseDamage} | Nível necessário: ${w.requiredLevel} | Preço: ${w.price} ⏣`,
        lore: presentation.lore,
        iconKey: presentation.iconKey,
      };
    });
  }

  private renderRows(): void {
    this.rows.forEach(r => r.destroy());
    this.rows = [];
    this.detailGroup?.destroy();
    this.detailGroup = undefined;

    const entries = this.entries.slice(this.page * PAGE_SIZE, (this.page + 1) * PAGE_SIZE);
    entries.forEach((entry, i) => {
      const y = 175 + i * 43;
      const rowBg = this.add.rectangle(305, y, 518, 40, MENU_PANEL.fill, 0.92)
        .setStrokeStyle(1, MENU_PANEL.border).setInteractive({ useHandCursor: true });
      const text = this.add.text(94, y, entry.name, {
        fontFamily: 'Courier New, monospace', fontSize: '16px', color: '#decfe5',
        wordWrap: { width: 450, useAdvancedWrap: true },
      }).setOrigin(0, 0.5);
      if (entry.iconKey && this.textures.exists(entry.iconKey)) {
        const icon = this.add.image(70, y, entry.iconKey, entry.iconFrame);
        icon.setScale(28 / Math.max(icon.width, icon.height));
        if (entry.tint !== undefined) icon.setTint(entry.tint);
        this.rows.push(icon);
      }
      rowBg.on('pointerover', () => rowBg.setFillStyle(0x3d2a48));
      rowBg.on('pointerout', () => rowBg.setFillStyle(0x2d2038));
      rowBg.on('pointerup', () => this.showDetail(entry));
      this.rows.push(rowBg, text);
    });
    const lastPage = Math.max(0, Math.ceil(this.entries.length / PAGE_SIZE) - 1);
    for (const delta of [-1, 1]) {
      const next = this.page + delta;
      if (next < 0 || next > lastPage) continue;
      const button = createPanelButton(this, 305 + delta * 112, 618, 180, 38,
        delta < 0 ? 'ANTERIOR' : 'PRÓXIMA', () => { this.page = next; this.renderRows(); });
      this.rows.push(button.background, button.text);
    }
    if (entries[0]) this.showDetail(entries[0]);
  }

  private showDetail(entry: CatalogEntry): void {
    this.detailGroup?.destroy();
    const group = this.add.container(610, 160);
    const bg = this.add.rectangle(285, 0, 580, 1, MENU_PANEL.fill, 0.96)
      .setOrigin(0.5, 0)
      .setStrokeStyle(2, MENU_PANEL.border);
    group.add(bg);
    const blocks: (Phaser.GameObjects.Image | Phaser.GameObjects.Text)[] = [];
    if (entry.iconKey && this.textures.exists(entry.iconKey)) {
      const big = this.add.image(285, 0, entry.iconKey, entry.iconFrame).setOrigin(0.5, 0);
      big.setScale(100 / Math.max(big.width, big.height));
      if (entry.tint !== undefined) big.setTint(entry.tint);
      blocks.push(big);
    }
    const title = this.add.text(285, 0, entry.name, {
      fontFamily: 'Courier New, monospace', fontSize: '24px', color: '#f6d77a', fontStyle: 'bold',
      align: 'center', wordWrap: { width: 520, useAdvancedWrap: true },
    }).setOrigin(0.5, 0);
    const subtitle = this.add.text(285, 0, entry.subtitle, {
      fontFamily: 'Courier New, monospace', fontSize: '14px', color: '#b89dc7',
      align: 'center', wordWrap: { width: 520, useAdvancedWrap: true },
    }).setOrigin(0.5, 0);
    const body = this.add.text(285, 0, `${entry.description}${entry.lore ? `\n\n“${entry.lore}”` : ''}`, {
      fontFamily: 'Courier New, monospace', fontSize: '14px', color: '#decfe5',
      wordWrap: { width: 520, useAdvancedWrap: true }, align: 'center', lineSpacing: 4,
    }).setOrigin(0.5, 0);
    blocks.push(title, subtitle, body);
    const layout = layoutStack(blocks.map(block => block.displayHeight), 20, 12);
    blocks.forEach((block, index) => block.setY(layout.tops[index]));
    bg.setSize(580, layout.height);
    group.add(blocks);
    const maxHeight = this.scale.gameSize.height - 200;
    const scale = Math.min(1, maxHeight / layout.height);
    group.setScale(scale).setPosition(610 + (580 * (1 - scale)) / 2, 160);
    this.detailGroup = group;
  }
}
