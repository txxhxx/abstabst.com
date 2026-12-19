import { headers } from "next/headers";
import { PostHog } from "posthog-node";

let posthogServer: PostHog | null = null;

// Returns null when PostHog is not configured, so a missing token never breaks the server.
export function getPostHogServer(): PostHog | null {
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  if (!token) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This warning stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
      );
    }
    return null;
  }
  posthogServer ??= new PostHog(token, {
    host: process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || "https://us.i.posthog.com",
    flushAt: 1,
    flushInterval: 0,
    requestTimeout: 2000,
    fetchRetryCount: 0,
    // Uncaught exceptions and unhandled promise rejections, on the Node.js runtime only
    enableExceptionAutocapture: process.env.NEXT_RUNTIME === "nodejs",
  });
  return posthogServer;
}

/**
 * Captures one event from a server action. Pass the authenticated user's id as `distinctId`.
 * Without one, the browser's X-POSTHOG-DISTINCT-ID header (sent by posthog-js) attributes it;
 * with neither, the event is personless. Never throws and never waits long.
 */
export async function captureServerEvent(options: {
  event: string;
  distinctId?: string;
  properties?: Record<string, unknown>;
}): Promise<void> {
  try {
    const posthog = getPostHogServer();
    if (!posthog) return;
    const h = await headers();
    const distinctId = options.distinctId ?? h.get("x-posthog-distinct-id") ?? undefined;
    const sessionId = h.get("x-posthog-session-id");
    posthog.capture({
      distinctId: distinctId ?? crypto.randomUUID(),
      event: options.event,
      properties: {
        ...options.properties,
        ...(sessionId ? { $session_id: sessionId } : {}),
        ...(distinctId ? {} : { $process_person_profile: false }),
      },
    });
    await posthog.flush().catch(() => {});
  } catch {
    // Analytics must never break the app's own work.
  }
}
