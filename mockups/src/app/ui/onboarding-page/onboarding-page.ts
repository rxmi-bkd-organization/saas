import { Component, input } from '@angular/core';
import { Ornament } from '../ornament/ornament';

/**
 * Layout of an onboarding question screen, on the deep green gradient: faint rosettes, a back button,
 * the title in the serif and an optional subtitle, then the projected content, and a gold action
 * button pinned to the bottom. Wrap it in an iPhone frame with a light status bar and home indicator.
 */
@Component({
  imports: [Ornament],
  selector: 'app-onboarding-page',
  host: {
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './onboarding-page.html',
})
export class OnboardingPage {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  /** Label of the gold button at the bottom; empty to draw no button. */
  readonly action = input('Continue');
}
