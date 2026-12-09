import { Component } from '@angular/core';
import { Ornament } from '../../ui/ornament/ornament';
import { TabBar } from '../../ui/tab-bar/tab-bar';

/** Profile screen: User details, language, change password, contact support and sign out, with the tab bar at the bottom. */
@Component({
  imports: [Ornament, TabBar],
  selector: 'app-profile',
  host: {
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-cream-50 to-cream-100',
  },
  templateUrl: './profile.html',
})
export class Profile {}
