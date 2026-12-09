import { Component } from '@angular/core';

/** Tasbih (prayer beads) drawn in `currentColor`. Size it with a `size-*` class. */
@Component({
  selector: 'app-tasbih',
  host: { class: 'block' },
  templateUrl: './tasbih.html',
})
export class Tasbih {}
