import AsyncStorage from "@react-native-async-storage/async-storage";

import { type Language, isLanguage } from "./languages";

const LANGUAGE_KEY = "language";

export async function readLanguage(): Promise<Language | null> {
  const stored = await AsyncStorage.getItem(LANGUAGE_KEY);
  return isLanguage(stored) ? stored : null;
}

export function saveLanguage(language: Language): Promise<void> {
  return AsyncStorage.setItem(LANGUAGE_KEY, language);
}
