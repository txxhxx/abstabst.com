import type { ReactNode } from "react";

/** One numbered section of a legal document. `id` is its URL fragment (`/privacy#photostar`). */
export type LegalSection = {
  id: string;
  title: string;
  body: ReactNode;
};

/**
 * A legal document in one locale. Copy lives in TSX (not the dictionary) so long passages can
 * carry links and lists; the page chrome comes from `components/legal-page.tsx`.
 */
export type LegalDocument = {
  title: string;
  metaDescription: string;
  /** ISO date the current version takes effect, e.g. "2026-11-29". */
  effectiveDate: string;
  intro: ReactNode;
  sections: LegalSection[];
};
