import { Component } from '@angular/core';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/** Share of learners still learning a month later, with and without a daily goal, in percent. */
const WITH_GOAL = 87;
const WITHOUT_GOAL = 34;

/**
 * Social proof screen, results: an onboarding screen, shown after First name.
 * How many learners with a daily goal keep learning, compared with those without one, and a review.
 */
@Component({
  imports: [OnboardingPage],
  selector: 'app-social-proof-results',
  host: { class: 'block h-full' },
  templateUrl: './social-proof-results.html',
})
export class SocialProofResults {
  protected readonly withGoal = WITH_GOAL;
  protected readonly withoutGoal = WITHOUT_GOAL;
}
