import { Component } from '@angular/core';
import { ChoiceRow } from '../../ui/choice-row/choice-row';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/** A level the User can pick: its name, what it means and how many of the three bars it fills. */
interface Level {
  readonly name: string;
  readonly description: string;
  readonly bars: 1 | 2 | 3;
}

const LEVELS: readonly Level[] = [
  { name: 'Beginner', description: "I'm just getting started", bars: 1 },
  { name: 'Intermediate', description: 'I know the main events', bars: 2 },
  { name: 'Advanced', description: 'I know it well', bars: 3 },
];

/**
 * Knowledge level screen: an onboarding screen, shown after the reviews.
 * Asks the User to rate their knowledge of the history of Islam: three levels, none picked.
 */
@Component({
  imports: [ChoiceRow, OnboardingPage],
  selector: 'app-knowledge-level',
  host: { class: 'block h-full' },
  templateUrl: './knowledge-level.html',
})
export class KnowledgeLevel {
  protected readonly levels = LEVELS;
}
