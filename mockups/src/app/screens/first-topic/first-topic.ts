import { Component } from '@angular/core';
import { ChoiceRow } from '../../ui/choice-row/choice-row';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/** Topics picked on Interests, in the order they are listed there. */
const TOPICS: readonly string[] = [
  'The life of the Prophet',
  'The Caliphates',
  'The Golden Age of science',
  'Al-Andalus',
];

/**
 * First topic screen: an onboarding screen, shown after Knowledge level.
 * Asks what the User would like to explore first, among the topics picked on Interests: none picked.
 */
@Component({
  imports: [ChoiceRow, OnboardingPage],
  selector: 'app-first-topic',
  host: { class: 'block h-full' },
  templateUrl: './first-topic.html',
})
export class FirstTopic {
  protected readonly topics = TOPICS;
}
