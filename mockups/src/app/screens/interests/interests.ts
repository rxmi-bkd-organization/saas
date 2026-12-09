import { Component } from '@angular/core';
import { ChoiceRow } from '../../ui/choice-row/choice-row';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/** Topics of the history of Islam the User can pick, in the order they are listed. */
const TOPICS: readonly string[] = [
  'The life of the Prophet',
  'The Companions',
  'The Caliphates',
  'The Golden Age of science',
  'Al-Andalus',
  'The Ottoman Empire',
];

/**
 * Interests screen: an onboarding screen, shown after Welcome.
 * Asks what interests the User in the history of Islam, lists topics to pick, none picked yet,
 * and has a gold Continue button.
 */
@Component({
  imports: [ChoiceRow, OnboardingPage],
  selector: 'app-interests',
  host: { class: 'block h-full' },
  templateUrl: './interests.html',
})
export class Interests {
  protected readonly topics = TOPICS;
}
