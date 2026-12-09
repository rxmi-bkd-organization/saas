import { Component, input } from '@angular/core';
import { Ornament } from '../../ui/ornament/ornament';
import { TextField } from '../../ui/text-field/text-field';

/**
 * Change password screen: asks for the User's current password, then a new one with a strength meter and its confirmation.
 * Once Update password is pressed, it can be drawn as updated: a check badge, a message that the new password
 * is set and a button back to Profile.
 */
@Component({
  imports: [Ornament, TextField],
  selector: 'app-change-password',
  host: {
    class: 'relative block min-h-full overflow-hidden bg-gradient-to-b from-cream-50 to-cream-100',
  },
  templateUrl: './change-password.html',
})
export class ChangePassword {
  /** Whether the password has been updated, drawing the success screen. */
  readonly updated = input(false);
}
