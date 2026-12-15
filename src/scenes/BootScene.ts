import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, LOGIC_HZ, TILE_SIZE } from '../config/display';
import { FixedStep } from '../core/fixedStep';

/** Scène de démarrage minimale : vérifie l'affichage, l'échelle et la boucle. */
export class BootScene extends Phaser.Scene {
  private readonly logic = new FixedStep(LOGIC_HZ);
  private ticks = 0;
  private info!: Phaser.GameObjects.Text;

  constructor() {
    super('Boot');
  }

  create(): void {
    this.drawGrid();

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 12, "Doyle's Chronicles", {
        fontFamily: 'monospace',
        fontSize: '16px',
        color: '#e8d8a0',
      })
      .setOrigin(0.5);

    this.info = this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 12, '', {
        fontFamily: 'monospace',
        fontSize: '8px',
        color: '#a0a0a0',
      })
      .setOrigin(0.5);
  }

  update(_time: number, delta: number): void {
    this.logic.advance(delta, () => {
      this.ticks++;
    });
    const zoom = this.scale.zoom;
    this.info.setText(
      `${GAME_WIDTH}x${GAME_HEIGHT}  x${zoom}  ${this.game.renderer.type === Phaser.WEBGL ? 'WebGL' : 'Canvas'}  logique ${LOGIC_HZ} Hz  pas ${this.ticks}`,
    );
  }

  /** Grille de tuiles 32×32 pour contrôler visuellement la netteté des pixels. */
  private drawGrid(): void {
    const g = this.add.graphics();
    g.lineStyle(1, 0x303030, 1);
    for (let x = 0; x <= GAME_WIDTH; x += TILE_SIZE) {
      g.lineBetween(x + 0.5, 0, x + 0.5, GAME_HEIGHT);
    }
    for (let y = 0; y <= GAME_HEIGHT; y += TILE_SIZE) {
      g.lineBetween(0, y + 0.5, GAME_WIDTH, y + 0.5);
    }
  }
}
