import { Component, input } from '@angular/core';
import { Tasbih } from '../tasbih/tasbih';

/** Logo mark: gold tasbih (prayer beads) in a soft ring. Size it with a `size-*` class. */
@Component({
  imports: [Tasbih],
  selector: 'app-logo',
  host: {
    class: 'flex items-center justify-center rounded-full ring-1',
    '[class.bg-cream-50/10]': "surface() === 'dark'",
    '[class.ring-gold-400/60]': "surface() === 'dark'",
    '[class.text-gold-300]': "surface() === 'dark'",
    '[class.bg-cream-50]': "surface() === 'light'",
    '[class.ring-gold-300]': "surface() === 'light'",
    '[class.text-gold-500]': "surface() === 'light'",
    '[class.shadow-lg]': "surface() === 'light'",
    '[class.shadow-gold-500/15]': "surface() === 'light'",
  },
  templateUrl: './logo.html',
})
export class Logo {
  /** Background the logo sits on: `dark` (deep green) or `light` (cream). */
  readonly surface = input<'dark' | 'light'>('dark');
}
