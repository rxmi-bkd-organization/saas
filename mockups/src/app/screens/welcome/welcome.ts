import { Component } from '@angular/core';
import { Logo } from '../../ui/logo/logo';
import { Ornament } from '../../ui/ornament/ornament';

/**
 * Welcome screen: the first onboarding screen, shown after the splash.
 * The logo on a faint rosette, a title and a tagline, a gold "Get started" button
 * and a link to Sign in for Users who already have an account.
 */
@Component({
  imports: [Logo, Ornament],
  selector: 'app-welcome',
  host: {
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './welcome.html',
})
export class Welcome {}
