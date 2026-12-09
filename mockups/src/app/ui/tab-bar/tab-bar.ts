import { Component, input } from '@angular/core';

/** Bottom tab bar with Home and Profile tabs. Place it at the bottom of the screen. */
@Component({
  selector: 'app-tab-bar',
  host: {
    class: 'block border-t border-cream-200 bg-cream-50/95 pb-[34px] backdrop-blur',
  },
  templateUrl: './tab-bar.html',
})
export class TabBar {
  /** Tab drawn as selected. */
  readonly active = input<'home' | 'profile'>('home');
}
