import { Component } from '@angular/core';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/**
 * Gender screen: an onboarding screen, shown after Interests.
 * Asks whether the User is a man or a woman, so the app speaks to them the right way:
 * two cream tiles, none picked, and a gold Continue button.
 */
@Component({
  imports: [OnboardingPage],
  selector: 'app-gender',
  host: { class: 'block h-full' },
  templateUrl: './gender.html',
})
export class Gender {}
