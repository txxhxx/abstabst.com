import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRightLarge } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import heroTree from "@/public/images/hero-tree.png";
import photostarArt from "@/public/images/photostar.png";
import instanceArt from "@/public/images/instance.png";

export const metadata: Metadata = {
  title: "Identity",
  description:
    "Abstract is a product studio. We make our own software and objects, and we make them with partners — always by the same principle: remove what doesn’t matter.",
};

const principles = [
  {
    n: "01",
    title: "Remove before you add.",
    body: "Every product starts as too much. Our work is taking things away — features, parts, steps, words — until only what earns its place is left. The last thing removed is usually the one that makes it work.",
  },
  {
    n: "02",
    title: "Structure over features.",
    body: "Complexity is not the problem; the lack of structure is. We look for the shape underneath a problem first. Get that right and most features stop being necessary.",
  },
  {
    n: "03",
    title: "One principle, any material.",
    body: "An app and a chair are answers to the same question: what is the simplest form that does the job well? We work in code and in wood, metal and fabric, and the method doesn’t change.",
  },
  {
    n: "04",
    title: "Made to be lived with.",
    body: "We design for the hundredth use, not the first impression. Quiet interfaces, durable joints, nothing that asks for attention it hasn’t earned. Good things age into the background.",
  },
  {
    n: "05",
    title: "Honest about what it is.",
    body: "Materials look like what they are. Interfaces say what they do. We don’t hide screws behind veneer or decisions behind dark patterns.",
  },
  {
    n: "06",
    title: "We use what we make.",
    body: "We build our own products first, and we live with them. That is how we learn what holds up — and it is the standard every partner project is held to.",
  },
];

const stages = [
  { label: "Observe", note: "See everything that’s there." },
  { label: "Outline", note: "Find the shape under the detail." },
  { label: "Reduce", note: "Drop what doesn’t carry weight." },
  { label: "Form", note: "Close it into one clear idea." },
  { label: "Resolve", note: "One mark, one line. Done." },
];

export default function AboutPage() {
  return (
    <div className="w-full bg-white text-ink">
      <SiteHeader current="Identity" />

      {/* Hero */}
      <section className="flex min-h-[760px] flex-col bg-stone max-tab:min-h-[600px]">
        <div className="page-x flex flex-col items-start gap-5 pt-[clamp(56px,7vw,96px)]">
          <p className="text-[13px] tracking-[0.04em] text-muted">About Abstract</p>
          <h1 className="max-w-[880px] text-[clamp(40px,5.4vw,80px)] leading-[1.02] font-normal tracking-[-0.045em]">
            We make things simpler
            <span className="block text-muted">by taking things away.</span>
          </h1>
          <p className="max-w-[560px] text-[17px] leading-[1.6] text-pretty">
            Abstract is a product studio. We design and build software and physical objects — our
            own, and with partners — by one principle: find what matters, remove the rest.
          </p>
        </div>
        <div className="flex min-h-[320px] flex-1 items-end justify-center overflow-hidden max-tab:min-h-[200px]">
          <Image
            src={heroTree}
            alt="Pencil sketch of one tree in five stages, each removing one thing, until it resolves into a blue disc on a single line"
            preload
            sizes="(min-width: 1400px) 1400px, 100vw"
            className="block h-auto w-[min(1400px,100%)]"
          />
        </div>
      </section>

      {/* The method, read off the tree */}
      <section className="border-b border-line">
        <div className="page-x grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-x-8 gap-y-6 py-[clamp(40px,5vw,64px)]">
          {stages.map((s, i) => (
            <div key={s.label} className="flex flex-col gap-1.5 border-t border-ink pt-4">
              <span className="text-[13px] text-muted">0{i + 1}</span>
              <span className="text-[clamp(20px,1.6vw,24px)] tracking-[-0.02em]">{s.label}</span>
              <span className="text-sm leading-normal text-muted">{s.note}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Name */}
      <section className="page-x flex flex-wrap items-end gap-x-16 gap-y-8 py-[clamp(72px,9vw,128px)]">
        <span className="text-[clamp(88px,13vw,196px)] leading-[0.9] font-normal tracking-[-0.06em] max-tab:text-[clamp(72px,22vw,120px)]">
          Abstract
        </span>
        <div className="flex max-w-[520px] min-w-0 flex-[1_1_320px] flex-col gap-3 pb-3">
          <p className="text-[15px] font-medium">ab·stract — to draw away from</p>
          <p className="text-[15px] leading-[1.6] text-pretty">
            Abstraction is how people have always handled complexity: a map instead of the land, a
            word instead of the thing, a chair instead of a pile of wood. It isn’t vague. Done
            well, it is the most precise version of an idea. That is the work we do.
          </p>
        </div>
      </section>

      {/* Principles */}
      <section id="principles" className="bg-stone-deep">
        <div className="page-x flex flex-col gap-[clamp(40px,5vw,64px)] py-[clamp(72px,9vw,128px)]">
          <h2 className="max-w-[640px] text-[clamp(28px,2.8vw,40px)] leading-[1.12] font-normal tracking-[-0.03em]">
            What we believe
            <span className="block text-muted-strong">Six principles behind everything we make.</span>
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-px bg-ink/15">
            {principles.map((p) => (
              <div
                key={p.n}
                className="flex flex-col gap-3 bg-stone-deep py-8 pr-[clamp(0px,3vw,40px)] tab:px-[clamp(20px,2.4vw,36px)]"
              >
                <span className="text-[13px] text-muted">{p.n}</span>
                <h3 className="text-[clamp(22px,1.8vw,26px)] leading-[1.2] tracking-[-0.02em]">
                  {p.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-pretty text-ink-soft">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two materials */}
      <section className="border-b border-line">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-px bg-line">
          {[
            {
              eyebrow: "Software",
              title: "Apps that turn clutter into structure.",
              body: "Mobile and web products for the things people own, keep and know. PhotoStar is the first; Instance, Folio and Ledger follow.",
              art: photostarArt,
              alt: "Pencil sketch: a square frame holding a blue star",
            },
            {
              eyebrow: "Objects",
              title: "Furniture and goods with nothing extra.",
              body: "Furniture, lighting and small objects for the home and studio — designed, prototyped and produced with the same restraint as our software.",
              art: instanceArt,
              alt: "Pencil sketch: one bent line ending in a blue square, a lamp in its simplest form",
            },
          ].map((m) => (
            <div
              key={m.eyebrow}
              className="flex flex-col gap-6 bg-white px-[clamp(20px,4vw,56px)] py-[clamp(40px,5vw,72px)]"
            >
              <div className="flex max-w-[480px] flex-col gap-2.5">
                <p className="text-[13px] tracking-[0.04em] text-muted">{m.eyebrow}</p>
                <h3 className="text-[clamp(26px,2.4vw,34px)] leading-[1.12] tracking-[-0.03em]">
                  {m.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-pretty text-muted">{m.body}</p>
              </div>
              <div className="relative aspect-[16/10]">
                <Image
                  src={m.art}
                  alt={m.alt}
                  fill
                  sizes="(min-width: 860px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Studio model */}
      <section className="page-x flex flex-wrap gap-x-16 gap-y-10 py-[clamp(72px,9vw,128px)]">
        <h2 className="min-w-0 flex-[1_1_320px] text-[clamp(28px,2.8vw,40px)] leading-[1.12] font-normal tracking-[-0.03em]">
          Our own products,
          <span className="block text-muted">and yours.</span>
        </h2>
        <div className="flex max-w-[640px] min-w-0 flex-[2_1_420px] flex-col gap-5 text-[17px] leading-[1.6] text-pretty">
          <p>
            Half of our time goes to products we own outright. We fund them, ship them and support
            them for years. That keeps us honest: we know what it costs to maintain a decision long
            after launch.
          </p>
          <p>
            The other half goes to partners — founders, companies and makers who have something
            complex and want it made clear. They get a team that treats their product like one of
            our own, because that is the only way we know how to work.
          </p>
          <div className="pt-2">
            <Link className="btn-outline" href="/collaborate">
              Work with us <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Next */}
      <section className="page-x flex flex-col border-t border-line py-[clamp(56px,7vw,96px)]">
        {[
          { label: "Our products", href: "/products" },
          { label: "Work with us", href: "/collaborate" },
        ].map((a) => (
          <Link
            key={a.label}
            href={a.href}
            className="flex items-center justify-between gap-6 py-1 text-ink transition-colors hover:text-muted"
          >
            <span className="text-[clamp(44px,6vw,88px)] leading-[1.08] font-normal tracking-[-0.045em]">
              {a.label}
            </span>
            <ChevronRightLarge className="flex-none max-tab:size-7" />
          </Link>
        ))}
      </section>

      <SiteFooter />
    </div>
  );
}
