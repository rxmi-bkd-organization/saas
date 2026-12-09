import { Component, input } from '@angular/core';

/** Labeled text input with an optional leading icon (`[leading]`) and trailing action (`[trailing]`). */
@Component({
  selector: 'app-text-field',
  host: {
    class: 'flex flex-col gap-2',
  },
  templateUrl: './text-field.html',
})
export class TextField {
  readonly label = input.required<string>();
  readonly type = input<'text' | 'email' | 'password'>('text');
  readonly placeholder = input('');
  readonly value = input('');
}
