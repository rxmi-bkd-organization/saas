import { Component, input } from '@angular/core';
import { Battery } from './battery/battery';
import { CellularSignal } from './cellular-signal/cellular-signal';
import { Clock } from './clock/clock';
import { DynamicIsland } from './dynamic-island/dynamic-island';
import { Wifi } from './wifi/wifi';

/** iPhone 17 Pro frame (402×874 CSS px screen, portrait) that projects a mockup screen. */
@Component({
  imports: [Battery, CellularSignal, Clock, DynamicIsland, Wifi],
  selector: 'app-iphone-frame',
  host: {
    class: 'inline-block',
  },
  templateUrl: './iphone-frame.html',
})
export class IphoneFrame {
  /** Color of the status bar: `dark` over light screen tops, `light` over dark ones. */
  readonly statusBar = input<'dark' | 'light'>('dark');

  /** Color of the home indicator: `dark` over light screen bottoms, `light` over dark ones. */
  readonly homeIndicator = input<'dark' | 'light'>('dark');
}
