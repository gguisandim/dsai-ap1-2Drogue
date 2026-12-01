// src/main.ts
import Phaser from 'phaser';
import { GameScene } from './scenes/GameScene';
import { BootScene } from './scenes/BootScene';
import { MenuScene } from './scenes/MenuScene';
import { GameModesScene } from './scenes/GameModesScene';
import { StageSelectScene } from './scenes/StageSelectScene';
import { CharacterCreatorScene } from './scenes/CharacterCreatorScene';
import { SettingsScene } from './scenes/SettingsScene';
import { CatalogScene } from './scenes/CatalogScene';
import { EditorScene } from './scenes/EditorScene';
import { CampaignCompletionScene } from './scenes/CampaignCompletionScene';
import { CreditsScene } from './scenes/CreditsScene';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  backgroundColor: '#0a0a0a',
  pixelArt: true,
  roundPixels: true,
  parent: document.body,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [
    BootScene,
    MenuScene,
    GameModesScene,
    StageSelectScene,
    CharacterCreatorScene,
    SettingsScene,
    CatalogScene,
    EditorScene,
    CampaignCompletionScene,
    CreditsScene,
    GameScene,
  ],
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 },
      debug: false,
    },
  },
};

const game = new Phaser.Game(config);
game.canvas.addEventListener('contextmenu', event => event.preventDefault());
if (import.meta.env.DEV) {
  (globalThis as typeof globalThis & { __UMBRA_GAME__?: Phaser.Game }).__UMBRA_GAME__ = game;
  if (new URLSearchParams(globalThis.location?.search ?? '').get('worldLabEmbed') === '1') {
    void import('./devtools/world-lab/WorldLabPreviewBridge')
      .then(({ registerWorldLabPreviewBridge }) => registerWorldLabPreviewBridge(game));
  }
}
