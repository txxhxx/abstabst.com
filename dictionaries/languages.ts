import type { LanguageOption } from "@/components/language-switch";
import type { SuggestionCopy } from "@/components/language-suggestion";
import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { kr } from "./kr";

/** Each locale named in its own language, for the language switch. */
export const languageOptions: LanguageOption[] = [
  { locale: "en", name: en.language.name },
  { locale: "kr", name: kr.language.name },
];

/** Language suggestion banner copy, each in its own language (the banner speaks the suggested one). */
export const suggestionCopy: Record<Locale, SuggestionCopy> = {
  en: en.language.suggestion,
  kr: kr.language.suggestion,
};
