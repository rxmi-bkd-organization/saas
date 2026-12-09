import { Component, input } from '@angular/core';
import { Ornament } from '../../ui/ornament/ornament';
import { TextField } from '../../ui/text-field/text-field';

/**
 * Forgot password screen: requests the Password Reset email; the new password is set on the Web Client.
 * Once the email is sent, it can be drawn as "Check your email": the address the link went to and a link
 * back to Sign in.
 */
@Component({
  imports: [Ornament, TextField],
  selector: 'app-forgot-password',
  host: {
    class: 'relative block min-h-full overflow-hidden bg-gradient-to-b from-cream-50 to-cream-100',
  },
  templateUrl: './forgot-password.html',
})
export class ForgotPassword {
  /** Whether the reset email has been sent, drawing the "Check your email" screen. */
  readonly sent = input(false);
}
