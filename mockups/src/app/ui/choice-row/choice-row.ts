import { Component } from '@angular/core';

/**
 * A cream row to pick on an onboarding question, with an empty round gold box on the right.
 * Project the label (and an optional second line), and an optional icon marked `[leading]`.
 */
@Component({
  selector: 'app-choice-row',
  host: {
    class:
      'flex w-full items-center gap-3 rounded-2xl border-2 border-transparent bg-cream-50 px-5 py-3 text-left text-lg font-medium text-forest-800',
  },
  template: `
    <ng-content select="[leading]" />
    <span class="flex flex-1 flex-col"><ng-content /></span>
    <span class="size-6 shrink-0 rounded-full border-2 border-gold-400"></span>
  `,
})
export class ChoiceRow {}
