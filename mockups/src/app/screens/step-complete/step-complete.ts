import { Component } from '@angular/core';
import { Ornament } from '../../ui/ornament/ornament';

/** Title of the step just completed: the current step on `home`. */
const TITLE = 'Your first win';

/** One result of the step, shown as a tile: its label, value and the icon it is drawn with. */
interface Stat {
  readonly label: string;
  readonly value: string;
  readonly icon: 'gold' | 'correct' | 'streak';
}

const STATS: readonly Stat[] = [
  { label: 'Gold', value: '+20', icon: 'gold' },
  { label: 'Correct', value: '4 / 5', icon: 'correct' },
  { label: 'Streak', value: '13 days', icon: 'streak' },
];

/**
 * Step complete screen: shown once Finish is pressed on the step's lesson.
 * A gold medallion with a trophy, the step's title, three tiles with what the step earned
 * (gold, right answers, streak) and a Continue button back to home.
 */
@Component({
  imports: [Ornament],
  selector: 'app-step-complete',
  host: {
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './step-complete.html',
})
export class StepComplete {
  protected readonly title = TITLE;
  protected readonly stats = STATS;
}
