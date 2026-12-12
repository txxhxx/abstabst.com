/**
 * English copy. This object is the source of truth for the dictionary's shape:
 * every other locale is typed as `Dictionary` and must provide the same keys.
 */
export const en = {
  meta: {
    siteName: "ABX Studio",
    /** Home page <title>, used as-is (no "· ABX Studio" suffix). */
    homeTitle: "ABX Studio — Simple software for complex problems",
    tagline: "Simple Software for Complex Problems",
    /** Alt text for the OpenGraph / Twitter share image. */
    ogImageAlt: "ABX Studio — Simple Software for Complex Problems",
    description:
      "ABX Studio (ABX) is a design and development studio making simple software for complex problems — our own products, and with partners.",
  },

  language: {
    /** Name of this language, in itself. */
    name: "English",
    switchLabel: "Change language",
    /** Banner offering this language to visitors who prefer it; always shown in this language. */
    suggestion: {
      label: "Language suggestion",
      message: "View this page in English?",
      go: "Go",
      dismiss: "Close",
      dismissLabel: "Close and keep the current language",
    },
  },

  nav: {
    home: "ABX Studio home",
    products: "Products",
    allProducts: "All products",
    company: "Company",
    identity: "Identity",
    leadership: "Leadership",
    collaborate: "Collaborate",
    menu: "Menu",
    closeMenu: "Close menu",
    search: "Search",
    account: "Client portal",
    x: "ABX on X",
  },

  footer: {
    subscribeTitle: "Get the latest from ABX first",
    subscribe: "Subscribe",
    products: "Products",
    company: "Company",
    support: "Support",
    identity: "Identity",
    leadership: "Leadership",
    principles: "Principles",
    workWithUs: "Work with us",
    contact: "Contact",
    follow: "Follow",
    rights: "© 2026 ABX Studio. All rights reserved",
    privacy: "Privacy",
    terms: "Terms",
  },

  legal: {
    eyebrow: "Legal",
    effective: "Effective",
    contents: "Contents",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
  },

  common: {
    learnMore: "Learn more",
    readMore: "Read more",
    inDevelopment: "In development",
    ourIdentity: "Our identity",
    ourProducts: "Our products",
    workWithUs: "Work with us",
    treeAlt:
      "Pencil sketch of one tree in five stages, each removing one thing, until it resolves into a red disc on a single line",
  },

  products: {
    photostar: {
      tag: "Digital assets",
      blurb: "Photos and files, gathered into one clear library.",
      alt: "Pencil sketch: a square frame holding a red star",
    },
    instance: {
      tag: "Physical assets",
      blurb: "Name your things now, link the exact product later.",
      alt: "Pencil sketch: one bent line ending in a red square, a lamp in its simplest form",
    },
    folio: {
      tag: "Knowledge assets · Concept",
      blurb: "Notes, highlights and sources, kept as one body of knowledge.",
      alt: "Pencil sketch: a red highlight above two lines of text",
    },
    ledger: {
      tag: "Financial assets · Concept",
      blurb: "Accounts and bills, reduced to what you own and owe.",
      alt: "Pencil sketch: one rising line ending in a red dot",
    },
  },

  home: {
    announcement: "Meet PhotoStar — photo management for Android, from ABX.",
    announcementLink: "Learn more",
    title: "Simple software for complex problems",
    lead: "ABX is a design and development studio. We turn complicated problems into software — and objects — that feel simple to live with.",
    ourProducts: "Our products",
    ourPrinciple: "Our principle",
    heroAlt:
      "Pencil sketch of one tree in five stages, each removing one thing: the leaves become an outline, the shadow and twigs drop away, the outline becomes a circle, and finally the circle closes into a red disc on a single line",
    actions: {
      getPhotoStar: "Get PhotoStar",
      allProducts: "All products",
      workWithUs: "Work with us",
    },
    whyTitle: "Why simple is hard",
    whySubtitle: "Complexity is not the problem. The lack of structure is.",
    whyBody:
      "Simple isn’t the absence of work — it’s the result of it. We remove the noise until only what matters is left, then build that, carefully. It’s how we make the apps and objects people live with.",
    giantWord: "Clarity",
    aboutTitle: "Simple Software for Complex Problems",
    aboutBody:
      "Every product starts as too much. ABX takes complex problems — files, things, knowledge, money, a partner’s business — and reduces them to simple, usable structures. Our own products, and those we make with partners.",
    aboutLink: "About ABX",
    pillars: ["Possessions", "Knowledge", "Decisions"],
  },

  productsPage: {
    metaTitle: "Products",
    metaDescription:
      "Software from ABX for the things people own, keep and know: PhotoStar, Instance, Folio and Ledger.",
    eyebrow: "Products",
    title: "Four kinds of assets.",
    titleMuted: "One way of keeping them.",
    lead: "Each product takes one part of life that tends to sprawl — files, things, knowledge, money — and reduces it to a structure you can live with.",
  },

  company: {
    metaTitle: "Identity",
    metaDescription:
      "ABX Studio is a design and development studio. We make simple software for complex problems — our own products, and with partners — always by the same principle: remove what doesn’t matter.",
    eyebrow: "About ABX",
    title: "We make things simpler",
    titleMuted: "by taking things away.",
    lead: "ABX Studio is a design and development studio. We design and build software and physical objects — our own, and with partners — by one principle: find what matters, remove the rest.",
    stages: [
      { label: "Observe", note: "See everything that’s there." },
      { label: "Outline", note: "Find the shape under the detail." },
      { label: "Reduce", note: "Drop what doesn’t carry weight." },
      { label: "Form", note: "Close it into one clear idea." },
      { label: "Resolve", note: "One mark, one line. Done." },
    ],
    nameDefinition: "ABX — Simple Software for Complex Problems",
    nameBody:
      "Three letters, set wide, with room around them. Our name is short on purpose — it is the same restraint we bring to the work. Complex problems rarely need complicated answers; they need the one clear structure underneath. Finding it, and building it well, is the work we do.",
    principlesTitle: "What we believe",
    principlesSubtitle: "Six principles behind everything we make.",
    principles: [
      {
        title: "Remove before you add.",
        body: "Every product starts as too much. Our work is taking things away — features, parts, steps, words — until only what earns its place is left. The last thing removed is usually the one that makes it work.",
      },
      {
        title: "Structure over features.",
        body: "Complexity is not the problem; the lack of structure is. We look for the shape underneath a problem first. Get that right and most features stop being necessary.",
      },
      {
        title: "One principle, any material.",
        body: "An app and a chair are answers to the same question: what is the simplest form that does the job well? We work in code and in wood, metal and fabric, and the method doesn’t change.",
      },
      {
        title: "Made to be lived with.",
        body: "We design for the hundredth use, not the first impression. Quiet interfaces, durable joints, nothing that asks for attention it hasn’t earned. Good things age into the background.",
      },
      {
        title: "Honest about what it is.",
        body: "Materials look like what they are. Interfaces say what they do. We don’t hide screws behind veneer or decisions behind dark patterns.",
      },
      {
        title: "We use what we make.",
        body: "We build our own products first, and we live with them. That is how we learn what holds up — and it is the standard every partner project is held to.",
      },
    ],
    materials: {
      software: {
        eyebrow: "Software",
        title: "Apps that turn clutter into structure.",
        body: "Mobile and web products for the things people own, keep and know. PhotoStar is the first; Instance, Folio and Ledger follow.",
      },
      objects: {
        eyebrow: "Objects",
        title: "Furniture and goods with nothing extra.",
        body: "Furniture, lighting and small objects for the home and studio — designed, prototyped and produced with the same restraint as our software.",
      },
    },
    studioTitle: "Our own products,",
    studioTitleMuted: "and yours.",
    studioBody: [
      "Half of our time goes to products we own outright. We fund them, ship them and support them for years. That keeps us honest: we know what it costs to maintain a decision long after launch.",
      "The other half goes to partners — founders, companies and makers who have something complex and want it made clear. They get a team that treats their product like one of our own, because that is the only way we know how to work.",
    ],
  },

  leadership: {
    metaTitle: "Leadership",
    metaDescription:
      "Meet the small team that leads ABX Studio, the design and development studio behind PhotoStar, Instance, Folio and Ledger.",
    eyebrow: "Company · Leadership",
    title: "A small team,",
    titleMuted: "accountable for every decision.",
    // TODO: replace placeholders with the real leadership team.
    leaders: [
      { name: "[NAME]", role: "Founder & CEO", bio: "[Short bio — one or two sentences.]" },
      { name: "[NAME]", role: "Head of Software", bio: "[Short bio — one or two sentences.]" },
      { name: "[NAME]", role: "Head of Objects", bio: "[Short bio — one or two sentences.]" },
    ],
  },

  photostar: {
    metaDescription:
      "PhotoStar is a photo and file manager for Android from ABX: browse a clean timeline, organize albums without effort and keep only what matters.",
    announcement: "PhotoStar is coming to Android. [LAUNCH DATE]",
    announcementLink: "Get notified",
    subLinks: { overview: "Overview", details: "Details", features: "Features" },
    getApp: "Get the app",
    facts: {
      platform: "Platform",
      price: "Price",
      version: "Current version",
      size: "Download size",
    },
    // TODO: replace placeholders once launch details are final.
    values: {
      platform: "Android",
      price: "[YOUR PRICE]",
      version: "[VERSION]",
      size: "[APP SIZE]",
    },
    browse: {
      eyebrow: "01 · Browse",
      title: "Your photos, in order.",
      body: "A clean timeline that keeps the noise out of the way. [REPLACE WITH PHOTOSTAR’S BROWSING FEATURE]",
    },
    organize: {
      eyebrow: "02 · Organize",
      title: "Structure without effort.",
      body: "Albums and groups that stay tidy as your library grows. [REPLACE WITH PHOTOSTAR’S ORGANIZING FEATURE]",
    },
    keep: {
      eyebrow: "03 · Keep",
      title: "Keep what matters.",
      body: "Clear the clutter, favorite the best shots, and let the rest fall away. [REPLACE WITH PHOTOSTAR’S CLEANUP FEATURE]",
    },
    ctaTitle: "Get PhotoStar",
    ctaBody: "Available for Android. [STORE LINK COMING SOON]",
    allProducts: "All products",
  },

  collaborate: {
    metaTitle: "Work with us",
    metaDescription:
      "ABX partners with founders, companies and makers on software and physical products — from first idea to shipped, and after.",
    eyebrow: "Work with ABX",
    title: "Bring us something complex.",
    titleMuted: "We’ll find the simple thing inside it.",
    lead: "We partner with founders, companies and makers on software and physical products — the same way we build our own. Small senior team, one process, from first idea to shipped.",
    startProject: "Start a project",
    howWeWork: "How we work",
    disciplines: {
      software: {
        eyebrow: "Software",
        title: "Apps and digital products",
        items: [
          "Product strategy and scoping",
          "UX and interface design",
          "iOS, Android and cross-platform apps",
          "Web apps and marketing sites",
          "Design systems",
          "Launch, maintenance and iteration",
        ],
      },
      objects: {
        eyebrow: "Objects",
        title: "Furniture and physical goods",
        items: [
          "Furniture and lighting design",
          "Homeware and small objects",
          "Material and finish selection",
          "Sketch, CAD and physical prototypes",
          "Manufacturer sourcing and production support",
          "Packaging and product identity",
        ],
      },
    },
    processTitle: "How we work",
    processSubtitle: "Five steps, the same for code or wood.",
    processLink: "The principles behind it",
    process: [
      {
        title: "Listen",
        time: "1–2 weeks",
        body: "We learn the problem, the people and the constraints before proposing anything. You get a short written brief back — what we heard, and what we think matters most.",
      },
      {
        title: "Reduce",
        time: "2–3 weeks",
        body: "We find the structure underneath. Flows, sketches and rough models, narrowed to one clear direction. This is where most of the value is decided.",
      },
      {
        title: "Make",
        time: "Varies",
        body: "Design and build in short cycles, with something you can hold or tap every week or two. Code, CAD and prototypes are shared openly as we go.",
      },
      {
        title: "Refine",
        time: "2–4 weeks",
        body: "Testing with real people and real materials. We remove what didn’t earn its place and fix what we find before anything ships or goes to production.",
      },
      {
        title: "Stay",
        time: "Ongoing",
        body: "Launch is the start of a product’s life. We hand over everything cleanly, and can stay on for maintenance, updates and the next version.",
      },
    ],
    modelsTitle: "Ways to work together",
    modelsSubtitle: "Start small. Grow if it fits.",
    typicalLength: "Typical length",
    models: [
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
    ],
    fitTitle: "We’re a good fit if",
    fit: [
      "You have a problem that feels too complicated, and want it simple — not just prettier.",
      "You want one team across strategy, design and build.",
      "You care about how it holds up in year three, not only at launch.",
      "You’re open to cutting things to make the rest better.",
    ],
    notFitTitle: "Probably not if you need",
    notFit: [
      "A feature list to execute exactly as written.",
      "Work where the deadline matters more than the outcome.",
      "Products designed to capture attention rather than serve people.",
    ],
    briefTitle: "Start a project",
    briefBody:
      "A few lines is enough. We read every brief and reply within two working days — including when we’re not the right team.",
    preferEmail: "Prefer email?",
    faqTitle: "Questions",
    faqs: [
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
    ],
  },

  briefForm: {
    name: "Name",
    email: "Email",
    company: "Company (optional)",
    timeline: "Timeline (optional)",
    timelinePlaceholder: "e.g. launch by spring",
    kindLegend: "What are we making?",
    kinds: ["Software", "Physical product", "Both", "Not sure yet"],
    stageLegend: "Where is it now?",
    stages: ["Just an idea", "Early design", "Something exists, needs rework", "Ready to build"],
    budgetLegend: "Budget range",
    budgets: ["Under $25k", "$25k – $75k", "$75k – $150k", "$150k+", "Not sure"],
    about: "Tell us about it",
    aboutPlaceholder: "What is it, who is it for, and what feels too complicated right now?",
    submit: "Send brief",
    hint: "Opens in your mail app. We reply within two working days.",
    sentBefore: "Your mail app should open with the brief filled in. If not, write to",
    sentAfter: ".",
    mail: {
      subject: "Project brief",
      name: "Name",
      company: "Company",
      email: "Email",
      kind: "What",
      stage: "Stage",
      budget: "Budget",
      timeline: "Timeline",
    },
  },
  portal: {
    metaTitle: "Client portal",
    metaDescription: "Sign in with your project codename to follow your project with ABX, stage by stage.",
    eyebrow: "Client portal",
    title: "Follow your project, stage by stage",
    lead: "Sign in with the project codename and password we sent you. Every stage, file and update appears here as we work.",
    codename: "Project codename",
    codenamePlaceholder: "e.g. AURORA",
    password: "Password",
    submit: "Open dashboard",
    submitting: "Signing in…",
    errors: {
      codename: "Enter your project codename.",
      password: "Enter your password.",
      invalid: "That codename and password don't match. Check the email we sent you.",
      limited: "Too many attempts. Wait 15 minutes, then try again.",
      server: "We couldn't sign you in just now. Try again in a moment.",
    },
    help: "Lost your password? Write to",
    backToSite: "Back to abstabst.com",
    signOut: "Sign out",
    live: "Live",
    updated: "Updated",
    justNow: "just now",
    secondsAgo: "{n}s ago",
    minutesAgo: "{n} min ago",
    refresh: "Refresh now",
    overall: "Overall progress",
    currentStage: "Current stage",
    started: "Started",
    launch: "Launch",
    daysLeft: "Days to launch",
    pm: "Project lead",
    stagesTitle: "Project stages",
    stagesHint: "Choose a stage to see its checklist and files.",
    stages: {
      consult: "Consultation",
      quote: "Quote",
      contract: "Contract",
      design: "Design consulting",
      develop: "Development",
      qa: "QA",
      deploy: "Launch",
      marketing: "Marketing consulting",
      maintain: "Maintenance",
    },
    status: { done: "Done", active: "In progress", upcoming: "Planned" },
    owner: "Owner",
    period: "Period",
    checklist: "Checklist",
    files: "Files",
    noFiles: "Files appear here when this stage starts.",
    tracks: "Workstreams",
    activityTitle: "Latest updates",
    kinds: { update: "Update", file: "File", approval: "Approval", meeting: "Meeting" },
    noRequests: "Nothing needs your input right now.",
    noMeeting: "No meeting scheduled.",
    noActivity: "Updates appear here as work moves.",
    requestsTitle: "Waiting on you",
    due: "Due",
    meetingTitle: "Next meeting",
    trendTitle: "Progress by week",
    paymentsTitle: "Payments",
    paymentStatus: { paid: "Paid", due: "Due", scheduled: "Scheduled" },
    maintenanceTitle: "After launch",
    warranty: "Free defect fixes",
    months: "{n} months",
    monthly: "Monthly maintenance",
  },
};

export type Dictionary = typeof en;
