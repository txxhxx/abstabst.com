export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { getPostHogServer } = await import("./lib/posthog-server");
    getPostHogServer();
  }
}

// Next.js calls this when a Server Component, Server Action, or proxy-routed request throws.
export async function onRequestError(
  err: unknown,
  request: { path: string; method: string },
  context: { routerKind: string; routePath: string; routeType: string },
) {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  try {
    const { getPostHogServer } = await import("./lib/posthog-server");
    const posthog = getPostHogServer();
    if (!posthog) return;
    posthog.captureException(err, {
      properties: {
        path: request.path,
        method: request.method,
        router_kind: context.routerKind,
        route_path: context.routePath,
        route_type: context.routeType,
      },
    });
    await posthog.flush().catch(() => {});
  } catch {
    // Error reporting must never break the app's own work.
  }
}
