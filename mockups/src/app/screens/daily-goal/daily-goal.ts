import { Component } from '@angular/core';
import { ChoiceRow } from '../../ui/choice-row/choice-row';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/** A daily goal the User can pick: its length and its name. */
interface Goal {
  readonly minutes: number;
  readonly name: string;
}

const GOALS: readonly Goal[] = [
  { minutes: 5, name: 'Casual' },
  { minutes: 10, name: 'Regular' },
  { minutes: 15, name: 'Serious' },
  { minutes: 20, name: 'Intense' },
];

/**
 * Daily goal screen: an onboarding screen, shown after Knowledge level.
 * Asks how much time a day the User wants to learn: four goals, none picked.
 */
@Component({
  imports: [ChoiceRow, OnboardingPage],
  selector: 'app-daily-goal',
  host: { class: 'block h-full' },
  templateUrl: './daily-goal.html',
})
export class DailyGoal {
  protected readonly goals = GOALS;
}
