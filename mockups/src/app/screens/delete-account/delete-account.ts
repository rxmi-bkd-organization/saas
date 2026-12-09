import { Component } from '@angular/core';
import { Ornament } from '../../ui/ornament/ornament';
import { TextField } from '../../ui/text-field/text-field';

/** Delete account screen: warns that deletion is permanent and asks for the User's password to confirm. */
@Component({
  imports: [Ornament, TextField],
  selector: 'app-delete-account',
  host: {
    class: 'relative block min-h-full overflow-hidden bg-gradient-to-b from-cream-50 to-cream-100',
  },
  templateUrl: './delete-account.html',
})
export class DeleteAccount {}
