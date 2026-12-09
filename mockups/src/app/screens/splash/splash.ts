import { Component } from '@angular/core';
import { Logo } from '../../ui/logo/logo';
import { Ornament } from '../../ui/ornament/ornament';

/** Splash screen: shown while the app starts, before Sign in. */
@Component({
  imports: [Logo, Ornament],
  selector: 'app-splash',
  host: {
    class:
      'relative flex min-h-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './splash.html',
})
export class Splash {}
