import { Component } from '@angular/core';
import { Logo } from '../../ui/logo/logo';
import { Ornament } from '../../ui/ornament/ornament';
import { TextField } from '../../ui/text-field/text-field';

/** Sign in screen: email and password, with links to Password Reset and Sign up. */
@Component({
  imports: [Logo, Ornament, TextField],
  selector: 'app-sign-in',
  host: {
    class: 'relative block min-h-full overflow-hidden bg-gradient-to-b from-cream-50 to-cream-100',
  },
  templateUrl: './sign-in.html',
})
export class SignIn {}
