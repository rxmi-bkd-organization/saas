import { Component } from '@angular/core';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';
import { TextField } from '../../ui/text-field/text-field';

/**
 * First name screen, also the sign up of the onboarding: an onboarding screen, shown after Goal motivation.
 * Signs the User up: asks their first name, email and password, all empty.
 */
@Component({
  imports: [OnboardingPage, TextField],
  selector: 'app-first-name',
  host: { class: 'block h-full' },
  templateUrl: './first-name.html',
})
export class FirstName {}
