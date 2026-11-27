import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PlusMinusIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CONTACT_EMAIL } from "@/components/site-nav";
import photostarArt from "@/public/images/photostar.png";
import instanceArt from "@/public/images/instance.png";
import { BriefForm } from "./brief-form";

export const metadata: Metadata = {
  title: "Work with us",
  description:
    "Abstract partners with founders, companies and makers on software and physical products — from first idea to shipped, and after.",
};

const disciplines = [
  {
    eyebrow: "Software",
    title: "Apps and digital products",
    art: photostarArt,
    alt: "Pencil sketch: a square frame holding a blue star",
    items: [
      "Product strategy and scoping",
      "UX and interface design",
      "iOS, Android and cross-platform apps",
      "Web apps and marketing sites",
      "Design systems",
      "Launch, maintenance and iteration",
    ],
  },
  {
    eyebrow: "Objects",
    title: "Furniture and physical goods",
    art: instanceArt,
    alt: "Pencil sketch: one bent line ending in a blue square, a lamp in its simplest form",
    items: [
      "Furniture and lighting design",
      "Homeware and small objects",
      "Material and finish selection",
      "Sketch, CAD and physical prototypes",
      "Manufacturer sourcing and production support",
      "Packaging and product identity",
    ],
  },
];

const process = [
  {
    n: "01",
    title: "Listen",
    time: "1–2 weeks",
    body: "We learn the problem, the people and the constraints before proposing anything. You get a short written brief back — what we heard, and what we think matters most.",
  },
  {
    n: "02",
    title: "Reduce",
    time: "2–3 weeks",
    body: "We find the structure underneath. Flows, sketches and rough models, narrowed to one clear direction. This is where most of the value is decided.",
  },
  {
    n: "03",
    title: "Make",
    time: "Varies",
    body: "Design and build in short cycles, with something you can hold or tap every week or two. Code, CAD and prototypes are shared openly as we go.",
  },
  {
    n: "04",
    title: "Refine",
    time: "2–4 weeks",
    body: "Testing with real people and real materials. We remove what didn’t earn its place and fix what we find before anything ships or goes to production.",
  },
  {
    n: "05",
    title: "Stay",
    time: "Ongoing",
    body: "Launch is the start of a product’s life. We hand over everything cleanly, and can stay on for maintenance, updates and the next version.",
  },
];

const models = [
  {
    title: "Sprint",
    fit: "To find a direction",
    length: "2–3 weeks",
    body: "A focused look at one problem. You leave with a clear concept, a prototype, and a plan for what to build.",
  },
  {
    title: "Project",
    fit: "To ship something defined",
    length: "2–6 months",
    body: "Fixed scope, from brief to launch or production. Agreed milestones, one team, no hand-offs between agencies.",
  },
  {
    title: "Partnership",
    fit: "To build over time",
    length: "6 months +",
    body: "An embedded studio team on a monthly basis, for products that keep evolving. Sometimes shared equity, when the fit is right.",
  },
];

const fit = [
  "You have a problem that feels too complicated, and want it simple — not just prettier.",
  "You want one team across strategy, design and build.",
  "You care about how it holds up in year three, not only at launch.",
  "You’re open to cutting things to make the rest better.",
];

const notFit = [
  "A feature list to execute exactly as written.",
  "Work where the deadline matters more than the outcome.",
  "Products designed to capture attention rather than serve people.",
];

const faqs = [
  {
    q: "Do you work with early-stage founders?",
    a: "Yes. Some of our best work starts with an idea and a sketch. A Sprint is usually the right first step — it’s small, and it tells both of us whether to go further.",
  },
  {
    q: "Can you do just design, or just development?",
    a: "We can, but we’re strongest end to end. When we only design, we stay involved through build so the reduction survives contact with engineering or the factory.",
  },
  {
    q: "Do you handle manufacturing for physical products?",
    a: "We design, prototype and prepare production files, then find and work with manufacturers on your behalf through samples and the first run. You own the tooling and the relationship.",
  },
  {
    q: "Who owns the work?",
    a: "You do. Code, files, designs and IP transfer on payment. Our own products are separate — we don’t reuse client work in them.",
  },
  {
    q: "How do you price?",
    a: "Sprints and Projects are fixed-price against an agreed scope. Partnerships are a monthly fee. We’ll give you a number after the first conversation, not before it.",
  },
  {
    q: "Where are you, and do you work remotely?",
    a: "We work with partners anywhere, mostly remotely, and travel for workshops, factory visits and launches when it matters.",
  },
];

const eyebrow = "text-[13px] tracking-[0.04em] text-muted";
const h2 = "text-[clamp(28px,2.8vw,40px)] leading-[1.12] font-normal tracking-[-0.03em]";

export default function CollaboratePage() {
  return (
    <div className="w-full bg-white text-ink">
      <SiteHeader current="Collaborate" />

      {/* Hero */}
      <section className="bg-stone">
        <div className="page-x flex flex-col items-start gap-6 py-[clamp(72px,10vw,152px)]">
          <p className={eyebrow}>Work with Abstract</p>
          <h1 className="max-w-[960px] text-[clamp(40px,5.4vw,80px)] leading-[1.02] font-normal tracking-[-0.045em]">
            Bring us something complex.
            <span className="block text-muted">We’ll find the simple thing inside it.</span>
          </h1>
          <p className="max-w-[600px] text-[17px] leading-[1.6] text-pretty">
            We partner with founders, companies and makers on software and physical products — the
            same way we build our own. Small senior team, one process, from first idea to shipped.
          </p>
          <div className="flex flex-wrap gap-3 pt-3 max-tab:flex-col max-tab:items-start">
            <a className="btn-outline" href="#brief">
              Start a project <ArrowRight />
            </a>
            <a className="btn-outline" href="#process">
              How we work <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* What we make */}
      <section className="border-b border-line">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-px bg-line">
          {disciplines.map((d) => (
            <div
              key={d.eyebrow}
              className="flex flex-col gap-8 bg-white px-[clamp(20px,4vw,56px)] py-[clamp(40px,5vw,72px)]"
            >
              <div className="flex flex-col gap-2">
                <p className={eyebrow}>{d.eyebrow}</p>
                <h2 className="text-[clamp(26px,2.4vw,34px)] leading-[1.12] tracking-[-0.03em]">
                  {d.title}
                </h2>
              </div>
              <div className="relative aspect-[16/9]">
                <Image
                  src={d.art}
                  alt={d.alt}
                  fill
                  sizes="(min-width: 860px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
              <ul className="flex flex-col border-t border-line">
                {d.items.map((item) => (
                  <li key={item} className="border-b border-line py-3 text-[15px]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="scroll-mt-16">
        <div className="page-x flex flex-col gap-[clamp(40px,5vw,64px)] py-[clamp(72px,9vw,128px)]">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
            <h2 className={h2}>
              How we work
              <span className="block text-muted-strong">Five steps, the same for code or wood.</span>
            </h2>
            <Link className="text-link" href="/company#principles">
              The principles behind it <ArrowRight size={12} strokeWidth={1.5} />
            </Link>
          </div>
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-8 gap-y-10">
            {process.map((s) => (
              <li key={s.n} className="flex flex-col gap-3 border-t border-ink pt-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[13px] text-muted">{s.n}</span>
                  <span className="text-[13px] text-muted">{s.time}</span>
                </div>
                <h3 className="text-[clamp(24px,2vw,28px)] tracking-[-0.03em]">{s.title}</h3>
                <p className="text-[15px] leading-[1.6] text-pretty text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Engagement models */}
      <section className="bg-stone-deep">
        <div className="page-x flex flex-col gap-[clamp(40px,5vw,64px)] py-[clamp(72px,9vw,128px)]">
          <h2 className={h2}>
            Ways to work together
            <span className="block text-muted-strong">Start small. Grow if it fits.</span>
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
            {models.map((m) => (
              <div key={m.title} className="flex flex-col gap-5 bg-white p-[clamp(24px,2.6vw,40px)]">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] text-muted">{m.fit}</span>
                  <h3 className="text-[clamp(30px,2.8vw,40px)] leading-none tracking-[-0.035em]">
                    {m.title}
                  </h3>
                </div>
                <p className="flex-1 text-[15px] leading-[1.6] text-pretty">{m.body}</p>
                <div className="flex items-center justify-between border-t border-line pt-4 text-sm">
                  <span className="text-muted">Typical length</span>
                  <span>{m.length}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fit */}
      <section className="page-x grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-x-16 gap-y-12 py-[clamp(72px,9vw,128px)]">
        <div className="flex flex-col gap-6">
          <h2 className={h2}>We’re a good fit if</h2>
          <ul className="flex flex-col border-t border-ink">
            {fit.map((f) => (
              <li key={f} className="flex gap-4 border-b border-line py-4 text-[17px] leading-[1.5]">
                <span aria-hidden="true" className="mt-[9px] size-2 flex-none bg-accent" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-6">
          <h2 className={`${h2} text-muted`}>Probably not if you need</h2>
          <ul className="flex flex-col border-t border-ink/40">
            {notFit.map((f) => (
              <li
                key={f}
                className="flex gap-4 border-b border-line py-4 text-[17px] leading-[1.5] text-muted"
              >
                <span aria-hidden="true" className="mt-[9px] size-2 flex-none border border-muted" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Brief */}
      <section id="brief" className="scroll-mt-16 bg-mist">
        <div className="page-x flex flex-wrap gap-x-16 gap-y-12 py-[clamp(72px,9vw,128px)]">
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
            <h2 className="text-[clamp(36px,4.4vw,64px)] leading-none font-normal tracking-[-0.04em]">
              Start a project
            </h2>
            <p className="max-w-[380px] text-[17px] leading-[1.6] text-pretty text-muted">
              A few lines is enough. We read every brief and reply within two working days —
              including when we’re not the right team.
            </p>
            <p className="pt-2 text-sm text-muted">
              Prefer email?{" "}
              <a className="text-ink underline underline-offset-[3px]" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <div className="min-w-0 flex-[2_1_520px]">
            <BriefForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-x flex flex-wrap gap-x-16 gap-y-8 py-[clamp(72px,9vw,128px)]">
        <h2 className={`${h2} min-w-0 flex-[1_1_300px]`}>Questions</h2>
        <div className="min-w-0 flex-[2_1_520px] border-t border-ink">
          {faqs.map((f) => (
            <details key={f.q} className="acc border-b border-line">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-[clamp(17px,1.4vw,19px)]">
                {f.q}
                <PlusMinusIcon className="flex-none" />
              </summary>
              <p className="max-w-[620px] pb-6 text-[15px] leading-[1.6] text-pretty text-muted">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
