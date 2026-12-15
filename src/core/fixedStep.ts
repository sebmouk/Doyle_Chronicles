/**
 * Accumulateur à pas fixe : la logique avance par pas de 1/hz seconde,
 * quelle que soit la fréquence d'affichage du navigateur (60, 120, 144 Hz...).
 */
export class FixedStep {
  readonly stepMs: number;
  private accumulator = 0;
  private readonly maxStepsPerFrame: number;

  constructor(hz: number, maxStepsPerFrame = 5) {
    this.stepMs = 1000 / hz;
    this.maxStepsPerFrame = maxStepsPerFrame;
  }

  /** Ajoute le temps écoulé et appelle `tick` autant de fois que nécessaire. */
  advance(deltaMs: number, tick: (stepMs: number) => void): void {
    this.accumulator += deltaMs;
    let steps = 0;
    while (this.accumulator >= this.stepMs && steps < this.maxStepsPerFrame) {
      tick(this.stepMs);
      this.accumulator -= this.stepMs;
      steps++;
    }
    // Après un long gel (onglet en arrière-plan), on abandonne le retard.
    if (steps === this.maxStepsPerFrame) {
      this.accumulator = 0;
    }
  }
}
