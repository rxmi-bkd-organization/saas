import { Component } from '@angular/core';
import { Ornament } from '../../ui/ornament/ornament';
import { TextField } from '../../ui/text-field/text-field';

/** Sign up screen: name, email and password, with a link back to Sign in. */
@Component({
  imports: [Ornament, TextField],
  selector: 'app-sign-up',
  host: {
    class: 'relative block min-h-full overflow-hidden bg-gradient-to-b from-cream-50 to-cream-100',
  },
  templateUrl: './sign-up.html',
})
export class SignUp {}
