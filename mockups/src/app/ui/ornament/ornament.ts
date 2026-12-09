import { Component } from '@angular/core';

/** Gold line-art rosette used as a background decoration. Size it with width/height classes. */
@Component({
  selector: 'app-ornament',
  host: {
    class: 'pointer-events-none block text-gold-400',
  },
  templateUrl: './ornament.html',
})
export class Ornament {}
