import type { LanguageOption } from "@/components/language-switch";
import { en } from "./en";
import { kr } from "./kr";

/** Each locale named in its own language, for the language switch. */
export const languageOptions: LanguageOption[] = [
  { locale: "en", name: en.language.name },
  { locale: "kr", name: kr.language.name },
];
