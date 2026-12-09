import { Component } from '@angular/core';

@Component({
  selector: 'app-clock',
  host: {
    class: 'text-lg font-semibold tracking-tight',
  },
  templateUrl: './clock.html',
})
export class Clock {}
