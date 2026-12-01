import Phaser from 'phaser';
import { moveFocus } from './MenuNavigation';

export const MENU_PANEL = { fill: 0x17231e, border: 0x627963, text: '#f6e9c7' };

interface KeyboardButton {
  readonly action: () => void;
  readonly setFocused: (focused: boolean) => void;
  readonly paint: () => void;
  pressed: boolean;
}

interface SceneKeyboardButtons {
  readonly buttons: KeyboardButton[];
  readonly onKeyDown: (event: KeyboardEvent) => void;
  readonly onKeyUp: (event: KeyboardEvent) => void;
  activeIndex: number;
}

const keyboardButtons = new WeakMap<Phaser.Scene, SceneKeyboardButtons>();

function registerKeyboardButton(
  scene: Phaser.Scene,
  background: Phaser.GameObjects.Rectangle,
  action: () => void,
  setFocused: (focused: boolean) => void,
  paint: () => void,
): void {
  let state = keyboardButtons.get(scene);
  if (!state) {
    const buttons: KeyboardButton[] = [];
    const focus = (index: number): void => {
      if (buttons.length === 0) return;
      buttons.forEach((button, buttonIndex) => {
        button.setFocused(buttonIndex === index);
        button.pressed = false;
        button.paint();
      });
      if (state) state.activeIndex = index;
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (buttons.length === 0) return;
      const backwards = event.key === 'ArrowUp' || event.key === 'ArrowLeft' ||
        (event.key === 'Tab' && event.shiftKey);
      if (event.key === 'Tab' || event.key.startsWith('Arrow')) {
        event.preventDefault();
        const direction = backwards ? -1 : 1;
        const current = state?.activeIndex ?? -1;
        const next = moveFocus(buttons.map(() => true), current, direction);
        if (next >= 0) focus(next);
      } else if ((event.key === 'Enter' || event.key === ' ') && state && state.activeIndex >= 0) {
        event.preventDefault();
        const button = buttons[state.activeIndex];
        if (!event.repeat) {
          button.pressed = true;
          button.paint();
        }
      }
    };
    const onKeyUp = (event: KeyboardEvent): void => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const button = state && state.activeIndex >= 0 ? buttons[state.activeIndex] : undefined;
      if (!button?.pressed) return;
      event.preventDefault();
      button.pressed = false;
      button.paint();
      button.action();
    };
    state = { buttons, onKeyDown, onKeyUp, activeIndex: -1 };
    keyboardButtons.set(scene, state);
    scene.input.keyboard?.on('keydown', onKeyDown);
    scene.input.keyboard?.on('keyup', onKeyUp);
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      scene.input.keyboard?.off('keydown', onKeyDown);
      scene.input.keyboard?.off('keyup', onKeyUp);
      keyboardButtons.delete(scene);
    });
  }

  const button: KeyboardButton = {
    action,
    setFocused,
    paint,
    pressed: false,
  };
  const isFirst = state.buttons.length === 0;
  state.buttons.push(button);
  if (isFirst) state.activeIndex = 0;
  button.setFocused(isFirst);
  button.paint();
  background.once('destroy', () => {
    const index = state?.buttons.indexOf(button) ?? -1;
    if (index < 0 || !state) return;
    state.buttons.splice(index, 1);
    if (state.activeIndex >= 0) {
      if (index < state.activeIndex) state.activeIndex -= 1;
      else if (index === state.activeIndex) state.activeIndex = state.buttons.length === 0
        ? -1
        : Math.min(index, state.buttons.length - 1);
      if (state.activeIndex >= 0) {
        state.buttons.forEach((item, buttonIndex) => {
          item.setFocused(buttonIndex === state?.activeIndex);
        });
      }
    }
  });
  background.on('pointerover', () => {
    const index = state?.buttons.indexOf(button) ?? -1;
    if (index < 0 || !state) return;
    state.buttons.forEach((item, buttonIndex) => {
      item.setFocused(buttonIndex === index);
      item.pressed = false;
      item.paint();
    });
    state.activeIndex = index;
  });
}

export function createPanelButton(
  scene: Phaser.Scene, x: number, y: number, width: number, height: number,
  label: string, action: () => void, keyboard = true,
) {
  const background = scene.add.rectangle(x, y, width, height, 0x273c31)
    .setStrokeStyle(2, MENU_PANEL.border).setInteractive({ useHandCursor: true });
  const text = scene.add.text(x, y, label, {
    fontFamily: 'Courier New, monospace', fontSize: height > 40 ? '20px' : '12px',
    fontStyle: 'bold', color: MENU_PANEL.text, align: 'center',
    wordWrap: { width: width - 12, useAdvancedWrap: true },
  }).setOrigin(0.5);
  let pressed = false;
  let focused = false;
  const paint = (hover = false) => background
    .setFillStyle(pressed ? 0x15291f : hover || focused ? 0x45614c : 0x273c31)
    .setStrokeStyle(focused ? 3 : 2, focused ? 0xf6d77a : MENU_PANEL.border);
  const activate = () => action();
  background.on('pointerover', () => paint(true));
  background.on('pointerout', () => { pressed = false; paint(); });
  background.on('pointerdown', () => { pressed = true; paint(true); });
  background.on('pointerup', () => {
    if (!pressed) return;
    pressed = false;
    paint(true);
    activate();
  });
  if (keyboard) {
    registerKeyboardButton(scene, background, activate, value => { focused = value; }, paint);
  } else {
    paint();
  }
  return { background, text };
}
