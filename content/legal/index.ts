import type { Locale } from "@/lib/i18n";
import { privacyEn } from "./privacy.en";
import { privacyKr } from "./privacy.kr";
import { termsEn } from "./terms.en";
import { termsKr } from "./terms.kr";
import type { LegalDocument } from "./types";

/**
 * One Privacy Policy and one Terms of Use cover every app. Each app has its own section,
 * so store listings can point at it directly: `/privacy#photostar`, `/kr/privacy#instance`.
 * When an app changes what it collects, update its section in both locales and bump
 * `effectiveDate`.
 */
export const privacyPolicy: Record<Locale, LegalDocument> = { en: privacyEn, kr: privacyKr };
export const termsOfUse: Record<Locale, LegalDocument> = { en: termsEn, kr: termsKr };
