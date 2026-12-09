import { Component } from '@angular/core';
import { ChoiceRow } from '../../ui/choice-row/choice-row';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/** A moment of the day the User can be reminded at: its name, time and icon. */
interface Moment {
  readonly name: string;
  readonly time: string;
  readonly icon: 'sunrise' | 'sun' | 'moon';
}

const MOMENTS: readonly Moment[] = [
  { name: 'In the morning', time: '8:00 AM', icon: 'sunrise' },
  { name: 'At lunchtime', time: '12:30 PM', icon: 'sun' },
  { name: 'In the evening', time: '8:00 PM', icon: 'moon' },
];

/**
 * Reminder screen: an onboarding screen, shown after Daily goal.
 * Asks when the User wants a daily notification: three moments of the day, none picked,
 * and a link to skip the reminder.
 */
@Component({
  imports: [ChoiceRow, OnboardingPage],
  selector: 'app-reminder',
  host: { class: 'block h-full' },
  templateUrl: './reminder.html',
})
export class Reminder {
  protected readonly moments = MOMENTS;
}
