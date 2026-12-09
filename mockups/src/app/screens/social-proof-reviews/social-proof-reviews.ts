import { Component } from '@angular/core';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/** A learner's review, shown as a card. */
interface Review {
  readonly quote: string;
  readonly author: string;
}

const REVIEWS: readonly Review[] = [
  {
    quote:
      'I finally understand the history I grew up hearing about. Ten minutes a day is all it takes.',
    author: 'Yasmine, 24',
  },
  {
    quote: 'The stories stay with me. I learn something new on my commute every morning.',
    author: 'Karim, 38',
  },
];

/**
 * Social proof screen, reviews: an onboarding screen, shown after Age range.
 * How many learners use the app, its average rating, and two reviews from learners.
 */
@Component({
  imports: [OnboardingPage],
  selector: 'app-social-proof-reviews',
  host: { class: 'block h-full' },
  templateUrl: './social-proof-reviews.html',
})
export class SocialProofReviews {
  protected readonly reviews = REVIEWS;
}
