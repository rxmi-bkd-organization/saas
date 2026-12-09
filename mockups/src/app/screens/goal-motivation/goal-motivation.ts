import { Component } from '@angular/core';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/** Daily goal picked on Daily goal, in minutes. */
const DAILY_MINUTES = 10;

/** What the daily goal adds up to over a period: time spent and steps done, at about 5 minutes a step. */
interface Total {
  readonly period: string;
  readonly time: string;
  readonly steps: string;
}

const TOTALS: readonly Total[] = [
  { period: 'In a week', time: '1 h 10 min', steps: '14 steps' },
  { period: 'In a month', time: '5 hours', steps: '60 steps' },
  { period: 'In a year', time: '60 hours', steps: '730 steps' },
];

/**
 * Goal motivation screen: an onboarding screen, shown after Reminder.
 * Shows what the daily goal picked on Daily goal adds up to over a week, a month and a year.
 */
@Component({
  imports: [OnboardingPage],
  selector: 'app-goal-motivation',
  host: { class: 'block h-full' },
  templateUrl: './goal-motivation.html',
})
export class GoalMotivation {
  protected readonly dailyMinutes = DAILY_MINUTES;
  protected readonly totals = TOTALS;
}
