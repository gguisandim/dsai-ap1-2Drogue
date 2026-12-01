import Phaser from 'phaser';
import { createForestMenuBackdrop } from '../presentation/ForestMenuBackdrop';

export class CampaignCompletionScene extends Phaser.Scene {
  private transitionTimer?: Phaser.Time.TimerEvent;

  public constructor() {
    super('CampaignCompletionScene');
  }

  public create(): void {
    createForestMenuBackdrop(this);
    this.add.text(640, 210, 'TRAVESSIA CONCLUÍDA', {
      fontFamily: 'Georgia, serif',
      fontSize: '43px',
      color: '#f0d98a',
      fontStyle: 'bold',
      stroke: '#17201c',
      strokeThickness: 5,
    }).setOrigin(0.5);
    this.add.text(640, 292,
      'O Credor foi derrotado. A dívida já não decide o destino destas terras.', {
        fontFamily: 'Georgia, serif',
        fontSize: '19px',
        color: '#fff0bd',
        align: 'center',
        wordWrap: { width: 760 },
      }).setOrigin(0.5);
    this.add.text(640, 386, 'OS CRÉDITOS COMEÇAM EM ALGUNS INSTANTES', {
      fontFamily: 'Georgia, serif',
      fontSize: '14px',
      color: '#d0d0b8',
      letterSpacing: 1,
    }).setOrigin(0.5);
    const credits = this.add.rectangle(640, 500, 300, 48, 0x344438, 0.9)
      .setStrokeStyle(1, 0xffe6a1, 1)
      .setInteractive({ useHandCursor: true });
    this.add.text(640, 500, 'ASSISTIR AOS CRÉDITOS', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: '#fff0bd',
      fontStyle: 'bold',
    }).setOrigin(0.5);
    credits.on('pointerdown', () => this.openCredits());
    this.input.keyboard?.once('keydown-ENTER', () => this.openCredits());
    this.input.keyboard?.once('keydown-SPACE', () => this.openCredits());
    this.transitionTimer = this.time.delayedCall(4000, () => this.openCredits());
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.transitionTimer?.remove(false);
    });
    this.cameras.main.fadeIn(350, 3, 7, 6);
  }

  private openCredits(): void {
    if (!this.scene.isActive()) return;
    this.transitionTimer?.remove(false);
    this.scene.start('CreditsScene');
  }
}
