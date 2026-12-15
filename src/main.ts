import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, LOGIC_HZ, MAX_ZOOM } from './config/display';
import { enableIntegerZoom } from './core/integerZoom';
import { BootScene } from './scenes/BootScene';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.WEBGL,
  parent: 'game',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#000000',
  pixelArt: true,
  roundPixels: true,
  fps: {
    target: LOGIC_HZ,
  },
  scale: {
    mode: Phaser.Scale.NONE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    zoom: 1,
  },
  scene: [BootScene],
};

const game = new Phaser.Game(config);
game.events.once(Phaser.Core.Events.READY, () => enableIntegerZoom(game, MAX_ZOOM));
