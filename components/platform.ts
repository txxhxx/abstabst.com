import type { StageId } from "@/lib/portal/stages";

/**
 * The ABX AI Product Platform shown on the home page: the layers (Blueprint, Forge, Agents)
 * and the agents ABX works with. This is how ABX delivers its services, not software clients
 * sign into. Names are not translated; every other word lives in `home.platform`.
 */
export type LayerSlug = "blueprint" | "forge" | "agents";
export const layers: { slug: LayerSlug; name: string }[] = [
  { slug: "blueprint", name: "Blueprint" },
  { slug: "forge", name: "Forge" },
  { slug: "agents", name: "Agents" },
];

/** Agents that build the client's product: the portal stages each covers, and the related page (unprefixed path). */
export type BuildAgentSlug = "scope" | "design" | "build" | "qa" | "launch" | "care";
export const buildCrew: { slug: BuildAgentSlug; name: string; stages: StageId[]; path: string }[] = [
  { slug: "scope", name: "Scope Agent", stages: ["consult", "quote", "contract"], path: "/business/contact" },
  { slug: "design", name: "Design Agent", stages: ["design"], path: "/business/websites" },
  { slug: "build", name: "Build Agent", stages: ["develop"], path: "/business/web-services" },
  { slug: "qa", name: "QA Agent", stages: ["qa"], path: "/business/why-abx" },
  { slug: "launch", name: "Launch Agent", stages: ["deploy", "marketing"], path: "/business/apps" },
  { slug: "care", name: "Care Agent", stages: ["maintain"], path: "/business/app-rescue" },
];

/** Agents ABX sets up to work inside the client's company: the AI agents service. */
export type WorkAgentSlug = "desk" | "sales" | "ops";
export const workCrew: { slug: WorkAgentSlug; name: string }[] = [
  { slug: "desk", name: "Desk Agent" },
  { slug: "sales", name: "Sales Agent" },
  { slug: "ops", name: "Ops Agent" },
];
