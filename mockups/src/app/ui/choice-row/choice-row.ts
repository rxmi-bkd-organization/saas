import { Component } from '@angular/core';

/**
 * A cream row to pick on an onboarding question, with an empty round gold box on the right.
 * Project the label (and an optional second line), and an optional icon marked `[leading]`.
 */
@Component({
  selector: 'app-choice-row',
  host: {
    class:
      'flex min-h-[60px] w-full items-center gap-4 rounded-2xl bg-cream-50 px-5 py-3 text-left text-[17px] font-medium text-forest-800 shadow-[0_6px_16px_rgb(0_0_0/0.25)]',
  },
  template: `
    <ng-content select="[leading]" />
    <span class="flex flex-1 flex-col"><ng-content /></span>
    <span class="size-6 shrink-0 rounded-full border-2 border-gold-400"></span>
  `,
})
export class ChoiceRow {}
