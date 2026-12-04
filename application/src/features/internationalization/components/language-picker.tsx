import { Host, Picker } from "@expo/ui";

import { useLanguageStore } from "../language-store";
import { LANGUAGE_NAMES, SUPPORTED_LANGUAGES } from "../languages";

export function LanguagePicker() {
  const language = useLanguageStore((state) => state.language);
  const setLanguage = useLanguageStore((state) => state.setLanguage);

  return (
    <Host matchContents>
      <Picker selectedValue={language} onValueChange={setLanguage}>
        {SUPPORTED_LANGUAGES.map((option) => (
          <Picker.Item key={option} label={LANGUAGE_NAMES[option]} value={option} />
        ))}
      </Picker>
    </Host>
  );
}
