/**
 * The agents ABX works with, shown on the home page. Names are not translated; every other
 * word lives in `home.buildCrew` and `home.workCrew`.
 */
/** Agents that build the client's product, each with its related Business page (unprefixed path). */
export type BuildAgentSlug = "scope" | "design" | "build" | "qa" | "launch" | "care";
export const buildCrew: { slug: BuildAgentSlug; name: string; path: string }[] = [
  { slug: "scope", name: "Scope Agent", path: "/business/contact" },
  { slug: "design", name: "Design Agent", path: "/business/websites" },
  { slug: "build", name: "Build Agent", path: "/business/web-services" },
  { slug: "qa", name: "QA Agent", path: "/business/why-abx" },
  { slug: "launch", name: "Launch Agent", path: "/business/apps" },
  { slug: "care", name: "Care Agent", path: "/business/app-rescue" },
];

/** Agents ABX sets up to work inside the client's company: the AI agents service. */
export type WorkAgentSlug = "desk" | "sales" | "ops";
export const workCrew: { slug: WorkAgentSlug; name: string }[] = [
  { slug: "desk", name: "Desk Agent" },
  { slug: "sales", name: "Sales Agent" },
  { slug: "ops", name: "Ops Agent" },
];
