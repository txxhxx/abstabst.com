import posthog from "posthog-js";

// Leave a missing token unset and the client uninitialized rather than passing an empty or placeholder key.
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();

if (token) {
  const apiHost = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || "https://us.i.posthog.com";
  posthog.init(token, {
    api_host: apiHost,
    // The PostHog app for your region
    ui_host: apiHost.includes("eu.") ? "https://eu.posthog.com" : "https://us.posthog.com",
    // Include the defaults option as required by PostHog
    defaults: "2026-08-30",
    // Enables capturing unhandled exceptions via Error Tracking
    capture_exceptions: true,
    // Same-origin requests (including server actions) carry X-POSTHOG-DISTINCT-ID / X-POSTHOG-SESSION-ID,
    // so server code can attribute what it reports to the same person and session.
    tracing_headers: [window.location.hostname],
    // Turn on debug in development mode
    debug: process.env.NODE_ENV === "development",
  });
} else if (process.env.NODE_ENV === "development") {
  console.error(
    "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
  );
}
