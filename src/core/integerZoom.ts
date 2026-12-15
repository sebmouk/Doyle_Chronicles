import Phaser from 'phaser';

/**
 * Garde une échelle entière (pixels nets) : la plus grande qui tient dans la
 * fenêtre, plafonnée à `maxZoom`, au minimum 1. Les marges restent noires.
 */
export function enableIntegerZoom(game: Phaser.Game, maxZoom: number): void {
  const scale = game.scale;

  const apply = (): void => {
    const zoom = Math.min(scale.getMaxZoom(), maxZoom);
    if (zoom !== scale.zoom) {
      // setZoom rappelle refresh(), qui réémet RESIZE : la garde ci-dessus évite la boucle.
      scale.setZoom(zoom);
    }
  };

  scale.on(Phaser.Scale.Events.RESIZE, apply);
  apply();
}
