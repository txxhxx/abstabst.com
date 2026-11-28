import { jsonLdString } from "@/lib/seo";

/** Structured data for search engines. A plain `<script>`: JSON-LD is data, not code to run. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />
  );
}
