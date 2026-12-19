import { SeverityNumber, type Logger } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";
import { after } from "next/server";

/**
 * Dedicated PostHog logger. Only lines emitted through `logEvent` are exported to PostHog Logs;
 * the app's existing console output is untouched. The logger comes from the LoggerProvider built
 * here, not from the global `logs` API.
 */
let provider: LoggerProvider | null | undefined;
let logger: Logger | null = null;

function getLogger(): Logger | null {
  if (provider !== undefined) return logger;
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  if (!token) {
    provider = null;
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This warning stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
      );
    }
    return null;
  }
  const host = (process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || "https://us.i.posthog.com").replace(/\/+$/, "");
  provider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": "abstabst-web" }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host}/i/v1/logs`,
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        }),
      }),
    ],
  });
  logger = provider.getLogger("abstabst-web");
  return logger;
}

type Level = "info" | "warn" | "error";

const SEVERITY: Record<Level, SeverityNumber> = {
  info: SeverityNumber.INFO,
  warn: SeverityNumber.WARN,
  error: SeverityNumber.ERROR,
};

/**
 * Emits one log line to PostHog Logs and schedules a flush after the response is sent.
 * Never throws and never waits on delivery. Attributes must not contain secrets or user data.
 */
export function logEvent(
  level: Level,
  body: string,
  attributes: Record<string, string | number | boolean> = {},
  distinctId?: string,
): void {
  try {
    const l = getLogger();
    if (!l || !provider) return;
    l.emit({
      body,
      severityNumber: SEVERITY[level],
      severityText: level.toUpperCase(),
      attributes: { ...attributes, ...(distinctId ? { posthogDistinctId: distinctId } : {}) },
    });
    const p = provider;
    after(async () => {
      await p.forceFlush().catch(() => {});
    });
  } catch {
    // Logging must never break the app's own work.
  }
}
