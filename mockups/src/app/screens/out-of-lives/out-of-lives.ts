import { Component } from '@angular/core';
import { Ornament } from '../../ui/ornament/ornament';

/** Number of lives a User can hold. */
const MAX_LIVES = 5;
/** Time left until the next life comes back. */
const NEXT_LIFE_IN = '4h 12m';

/**
 * Out of lives screen: shown when a wrong answer takes the User's last life during a step.
 * A broken heart in a red medallion, every life drawn empty, the time until the next life comes back,
 * and a Back to home button; the step's progress is lost.
 */
@Component({
  imports: [Ornament],
  selector: 'app-out-of-lives',
  host: {
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './out-of-lives.html',
})
export class OutOfLives {
  protected readonly lives = Array.from({ length: MAX_LIVES }, (_, index) => index);
  protected readonly nextLifeIn = NEXT_LIFE_IN;
}
