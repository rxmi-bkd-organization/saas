import { Component } from '@angular/core';
import { ChoiceRow } from '../../ui/choice-row/choice-row';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/** Age ranges the User can pick from, youngest first. */
const AGE_RANGES: readonly string[] = ['15–25', '25–35', '35–45', '45+'];

/**
 * Age range screen: an onboarding screen, shown after Gender.
 * Asks the User's age range: one cream row per range, none picked, and a gold Continue button.
 */
@Component({
  imports: [ChoiceRow, OnboardingPage],
  selector: 'app-age-range',
  host: { class: 'block h-full' },
  templateUrl: './age-range.html',
})
export class AgeRange {
  protected readonly ageRanges = AGE_RANGES;
}
