import { Component } from '@angular/core';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/** First name given on First name. */
const FIRST_NAME = 'Alex';

/** One answer of the onboarding, as a line of the plan. */
interface PlanLine {
  readonly label: string;
  readonly value: string;
}

const PLAN: readonly PlanLine[] = [
  { label: 'Level', value: 'Beginner' },
  { label: 'Starting with', value: 'The life of the Prophet' },
  { label: 'Daily goal', value: '10 minutes' },
  { label: 'Reminder', value: '8:00 PM' },
];

/**
 * Plan ready screen: an onboarding screen, shown after the results.
 * Greets the User by the first name given on First name, and sums up the plan built from their answers.
 */
@Component({
  imports: [OnboardingPage],
  selector: 'app-plan-ready',
  host: { class: 'block h-full' },
  templateUrl: './plan-ready.html',
})
export class PlanReady {
  protected readonly firstName = FIRST_NAME;
  protected readonly plan = PLAN;
}
