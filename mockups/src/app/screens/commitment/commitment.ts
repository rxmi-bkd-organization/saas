import { Component } from '@angular/core';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/** First name given on First name. */
const FIRST_NAME = 'Alex';

/** Daily goal picked on Daily goal, in minutes. */
const DAILY_MINUTES = 10;

/**
 * Commitment screen: the last onboarding screen, shown after Plan ready.
 * The User commits to their daily goal for a week by holding a gold medallion with a fingerprint.
 */
@Component({
  imports: [OnboardingPage],
  selector: 'app-commitment',
  host: { class: 'block h-full' },
  templateUrl: './commitment.html',
})
export class Commitment {
  protected readonly firstName = FIRST_NAME;
  protected readonly dailyMinutes = DAILY_MINUTES;
}
