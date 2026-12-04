import { create } from "zustand";

import i18n from "./i18n";
import { readLanguage, saveLanguage } from "./language-storage";
import { FALLBACK_LANGUAGE, type Language } from "./languages";

type LanguageState = {
  isLoading: boolean;
  language: Language;
  restore: () => Promise<void>;
  setLanguage: (language: Language) => Promise<void>;
};

async function readStoredLanguage(): Promise<Language> {
  try {
    return (await readLanguage()) ?? FALLBACK_LANGUAGE;
  } catch (error) {
    console.error("Failed to read the stored language", error);
    return FALLBACK_LANGUAGE;
  }
}

async function persistLanguage(language: Language): Promise<void> {
  try {
    await saveLanguage(language);
  } catch (error) {
    console.error("Failed to save the language", error);
  }
}

export const useLanguageStore = create<LanguageState>()((set) => {
  async function restore() {
    const language = await readStoredLanguage();
    await i18n.changeLanguage(language);
    const restored: Partial<LanguageState> = { isLoading: false, language };
    set(restored);
  }

  async function setLanguage(language: Language) {
    const chosen: Partial<LanguageState> = { language };
    await i18n.changeLanguage(language);
    set(chosen);
    await persistLanguage(language);
  }

  const initialState: LanguageState = {
    isLoading: true,
    language: FALLBACK_LANGUAGE,
    restore,
    setLanguage,
  };

  return initialState;
});
