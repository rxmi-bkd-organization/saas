import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AppIcons } from './app-icons/app-icons';

@Component({
  imports: [AppIcons, RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  /** Galleries listed in the tab bar, in order. */
  protected readonly galleries = [
    { path: '/onboarding', label: 'Onboarding' },
    { path: '/application', label: 'Application' },
  ];
}
