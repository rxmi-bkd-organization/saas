import { Component } from '@angular/core';
import { Ornament } from '../../ui/ornament/ornament';

interface LanguageOption {
  readonly code: string;
  /** Name of the language, written in that language. */
  readonly name: string;
  /** Name of the language in English. */
  readonly englishName: string;
}

const LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', name: 'English', englishName: 'English' },
  { code: 'fr', name: 'Français', englishName: 'French' },
  { code: 'es', name: 'Español', englishName: 'Spanish' },
  { code: 'ar', name: 'العربية', englishName: 'Arabic' },
];

/** Code of the language drawn as picked. */
const PICKED = 'en';

/** Language screen: opened from Profile; lists every language, the picked one marked with a check. */
@Component({
  imports: [Ornament],
  selector: 'app-language',
  host: {
    class: 'relative block min-h-full overflow-hidden bg-gradient-to-b from-cream-50 to-cream-100',
  },
  templateUrl: './language.html',
})
export class Language {
  protected readonly languages = LANGUAGES;
  protected readonly picked = PICKED;
}
