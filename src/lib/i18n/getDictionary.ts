import { defaultLocale, type Locale } from "./config";
import { enDictionary } from "./dictionaries/en";
import { neDictionary } from "./dictionaries/ne";

const dictionaries = {
  en: enDictionary,
  ne: neDictionary,
} as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}
