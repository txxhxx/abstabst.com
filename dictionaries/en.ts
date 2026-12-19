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
      "ABX Studio (ABX) is a design and development studio that builds apps, websites, web services and AI agents with a crew of AI product agents, reviewed by people at every step.",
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
    business: "Business",
    businessOverview: "Overview",
    whyAbx: "Why ABX",
    businessPricing: "Pricing",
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
    business: "Business",
    support: "Support",
    identity: "Identity",
    leadership: "Leadership",
    principles: "Principles",
    contact: "Talk to us",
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
    announcement: "New: stuck building an app with AI? We’ll get it running.",
    announcementLink: "Learn more",
    title: "AI agents build it. People answer for it.",
    lead: "ABX is a design and development studio that works with a crew of AI product agents. We map your business into a Blueprint, our agents build on it in Forge, and a person at ABX reviews every step before it reaches you.",
    meetAgents: "Meet the agents",
    howItWorks: "Our philosophy",
    heroAlt:
      "Pencil sketch of one tree in five stages, each removing one thing: the leaves become an outline, the shadow and twigs drop away, the outline becomes a circle, and finally the circle closes into a red disc on a single line",
    projects: {
      title: "Projects",
      region: "ABX projects",
      prev: "Previous project",
      next: "Next project",
      chips: "Choose a project",
      pause: "Pause the carousel",
      play: "Play the carousel",
      seeAll: "See all",
    },
    philosophy: {
      label: "Philosophy",
      statement: "We turn complex businesses into simple software.",
      statementMuted:
        "AI agents take on the repeatable work, from the first brief to the live service. People at ABX make every decision that matters, and answer for it.",
    },
    buildCrew: {
      title: "Our Services",
      agents: {
        scope: {
          body: "Turns a first conversation into a brief, a scope and a quote.",
        },
        design: {
          body: "Turns the Blueprint into screen flows, wireframes and a design system.",
        },
        build: {
          body: "Writes readable code for apps, websites and web services.",
        },
        qa: {
          body: "Tests every change for bugs, accessibility and speed.",
        },
        launch: {
          body: "Ships to servers and app stores, with search and analytics in place.",
        },
        care: {
          body: "Keeps live services running and rescues apps that got stuck.",
        },
      },
      gatesTitle: "Agents draft. People decide.",
      gates: [
        { label: "Direction", body: "You and ABX decide what gets built." },
        { label: "Launch", body: "A person reads the code and the test results before anything ships." },
        { label: "Cost", body: "Nothing that costs money runs before someone approves it." },
      ],
      portalLink: "Client portal",
    },
    workCrew: {
      eyebrow: "Work Crew",
      title: "Agents that work in your company.",
      lead: "Once set up, these agents take on the repetitive work in your team. ABX builds them on your Blueprint, connects them to the tools you already use, and keeps looking after them.",
      agents: {
        desk: {
          role: "Inquiries",
          body: "Answers customer questions and handles bookings around the clock, and hands anything unclear to a person.",
        },
        sales: {
          role: "Sales",
          body: "Sorts leads, writes follow-ups and drafts proposals. Nothing goes out until you approve it.",
        },
        ops: {
          role: "Operations",
          body: "Takes on repeat operations: reports, data cleanup and routine checks.",
        },
      },
      startsAt: "Starts at",
      firstStep: "Not sure what to hand over yet?",
    },
    actions: {
      contact: "Talk to us",
      pricing: "See pricing",
      whyAbx: "Why ABX",
    },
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

  business: {
    metaTitle: "Business",
    metaDescription:
      "AI work setup, AI agents, mobile apps, app rescue, company websites and web services from ABX. Built for small companies and solo founders, only as much as you need, priced up front.",
    nav: {
      overview: "Overview",
      pricing: "Pricing",
      contact: "Talk to us",
    },
    price: {
      from: "From {p}",
      perMonth: "{p}/mo",
      perLanguage: "{p} per language",
      quote: "Custom quote",
      startsAt: "Starts at",
      plus: "+",
      vat: "Prices exclude VAT.",
    },
    hero: {
      title: "Tell us where you’re stuck.",
      titleMuted: "We build only what you need.",
      lead: "ABX sets up AI and builds apps and websites for small companies and solo founders. Every price is public, and we read and answer every inquiry ourselves.",
      contact: "Talk to us",
      pricing: "See pricing",
    },
    forWhom: "Who it’s for",
    servicesTitle: "Find the service for where you are",
    servicesSubtitle: "Six services, every price public.",
    rescue: {
      eyebrow: "New",
      title: "Stuck building an app with AI? We’ll get it running.",
      body: "If you vibe-coded your way this far, you’ve already started. Someone who reads the code finishes the errors and the deploy.",
      symptomsTitle: "This is for you if",
      symptoms: [
        "Every fix you ask the AI for adds another error",
        "It works on your machine, but the deployed app shows nothing",
        "You stalled while adding sign-in or payments",
        "No one can explain how the code works",
      ],
      stepsTitle: "It starts with a diagnosis",
      contact: "Request a diagnosis",
      details: "More about app rescue",
    },
    case: {
      label: "Case study",
      title: "PhotoStar",
      subtitle: "Instead of a client case, here is how we work, on an app of our own.",
      steps: [
        {
          label: "Problem",
          body: "Photos and files were scattered across the phone, so finding the one you needed meant scrolling for ages.",
        },
        {
          label: "Solution",
          body: "Instead of adding features, we cut it down to three flows: browse, organize and keep. ABX did the planning, design and Android development.",
        },
        {
          label: "Result",
          body: "An Android app that brings scattered photos and files into one library. We build client apps the same way.",
        },
      ],
      link: "See PhotoStar",
    },
    start: {
      title: "How an inquiry starts",
      subtitle: "No polished brief needed.",
      steps: [
        "Send a few lines about where you are. There’s no form to follow.",
        "We read it ourselves and reply within 2 business days.",
        "We agree on scope and price together before any work starts.",
      ],
    },
    termsTitle: "Terms for every service",
    termsSubtitle: "The same for every plan.",
    terms: [
      "50% deposit, 50% on delivery",
      "Two rounds of revisions in every plan; scope changes are quoted separately",
      "One month of free bug fixes after delivery",
      "Ongoing maintenance from ₩200,000/mo, if you want it",
    ],
    ctaTitle: "Not sure which one fits?",
    ctaBody: "Tell us what you do and what’s getting in the way. We’ll point you to the right service and plan.",
    offerPage: {
      plansTitle: "Plans and pricing",
      contact: "Talk to us",
      allPricing: "All pricing",
      otherOffers: "Other services",
    },
    agentRoles: [
      { title: "Marketing", body: "Keeps analyzing results and suggests the next campaign." },
      { title: "Customer support", body: "Sorts inquiries, drafts replies and alerts the right person to urgent ones." },
      { title: "Sales", body: "Researches prospects, drafts outreach emails and reminds you to follow up." },
      { title: "Operations", body: "Summarizes sales, stock and schedules, and flags anything unusual." },
    ],
    briefing: {
      label: "Example",
      title: "Morning briefing",
      time: "7:30 AM",
      items: [
        "3 meetings today · first at 10:00",
        "6 new inquiries since yesterday · 1 needs a reply today",
        "2 deadlines this week · quote draft ready",
      ],
      caption: "An example of the briefing you get each morning in your messenger. What goes in it is set to your work.",
    },
    offers: {
      "ai-setup": {
        name: "AI work setup",
        forWhom: "Owners who want to use AI but don’t know which work to hand it first",
        tagline: "AI that knows your work, in one engagement",
        summary: "We find which of your work AI can take on, then set it up so you can use it right away.",
        body: "For owners who aren’t sure what to hand to AI. We listen to how you work, show you what can be automated, and set it up ready to use.",
        metaDescription:
          "ABX finds which of your work AI can take on and sets it up ready to use, from a morning briefing to skills tuned to how your company works. From ₩900,000.",
        includesTitle: "What’s included",
        includes: [
          "A review of what can be automated, task by task",
          "A morning briefing in the messenger you already use",
          "The latest AI tools, with skills tuned to your work",
          "Results that fit how your company works, not generic AI answers",
        ],
        heads: { name: "Plan", scope: "Includes", price: "Price", duration: "", monthly: "" },
        plans: [
          { name: "Diagnosis", scope: "Work interviews, an automation map and a priority report", duration: "", note: "Deducted if you go on to setup" },
          { name: "Starter", scope: "1 person, 2 tasks, morning briefing, 1-hour walkthrough", duration: "", note: "" },
          { name: "Team", scope: "5 tasks, connections to your work tools, 2 team training sessions", duration: "", note: "" },
          { name: "Care", scope: "Fixes when something breaks, skill updates, a monthly check-up", duration: "", note: "Optional" },
        ],
        note: "The first 30-minute consultation is free. AI tool subscriptions and API usage are paid by you.",
      },
      "ai-agents": {
        name: "AI agent teammate",
        forWhom: "Teams buried in inquiries, sales and operations, not ready to hire for them",
        tagline: "Add a teammate who never clocks out",
        summary: "We design and deploy agents that work around the clock on your team’s repetitive work.",
        body: "We design and deploy agents that work around the clock. Your team’s repetitive work goes to one agent, so people can focus on decisions — and labor costs stay in check.",
        metaDescription:
          "ABX designs and deploys AI agents for marketing, customer support, sales and operations. Setup from ₩3,000,000, plus from ₩500,000/mo.",
        includesTitle: "What an agent takes on",
        includes: [],
        heads: { name: "Plan", scope: "Includes", price: "Setup", duration: "", monthly: "Monthly" },
        plans: [
          { name: "Single", scope: "1 agent, 3 connections", duration: "", note: "" },
          { name: "Team", scope: "3 agents, 8 connections, an admin dashboard", duration: "", note: "" },
        ],
        note: "Messages to people outside your company and anything that costs money run only after your approval. API usage is billed separately.",
      },
      apps: {
        name: "Mobile app development",
        forWhom: "People with an app idea and no one to take it from plan to launch",
        tagline: "From idea to the app stores",
        summary: "Planning, design, iOS and Android development and store launch, with one person accountable.",
        body: "From shaping the plan to design, iOS and Android development and store launch, one person is accountable from start to finish.",
        metaDescription:
          "ABX builds iOS and Android apps from plan to store launch. MVP from ₩5,000,000 in 4–6 weeks.",
        includesTitle: "One person, start to finish",
        includes: ["Shaping the plan", "Design", "iOS and Android development", "App store launch"],
        heads: { name: "Plan", scope: "Scope", price: "Price", duration: "Timeline", monthly: "" },
        plans: [
          { name: "MVP", scope: "Up to 8 screens, 1 core feature", duration: "4–6 weeks", note: "" },
          { name: "Standard", scope: "Sign-in, notifications, payments, admin screens", duration: "8–12 weeks", note: "" },
          { name: "Custom", scope: "Complex integrations, AI features", duration: "To be agreed", note: "" },
        ],
        note: "",
      },
      "app-rescue": {
        name: "App rescue",
        forWhom: "People whose vibe-coded app stalled on errors or deployment",
        tagline: "Stuck building an app with AI? We’ll get it running.",
        summary: "We diagnose apps built with AI coding tools, fix them and see them deployed.",
        body: "We take over apps that stalled while being built with AI coding tools such as Cursor, Lovable or Bolt. First we diagnose the cause and the scope of the fix within 3 days; if you go ahead, we fix it and see it deployed.",
        metaDescription:
          "ABX diagnoses and fixes apps that stalled on errors or deployment while being built with AI coding tools. Diagnosis ₩300,000 in 3 days, credited if you go ahead. Fixes from ₩1,000,000 in 1–2 weeks.",
        includesTitle: "From diagnosis to deploy",
        includes: [
          "Diagnosis of what breaks and why the deploy fails",
          "What to fix and what to rebuild, told apart",
          "Fixes checked all the way to a live deploy",
          "A walkthrough of the structure, so you can fix it yourself next time",
        ],
        heads: { name: "Step", scope: "Includes", price: "Price", duration: "Timeline", monthly: "" },
        plans: [
          { name: "Diagnosis", scope: "Code and deployment review, report on causes, scope and quote", duration: "Within 3 days", note: "Credited if you go ahead" },
          { name: "Fix", scope: "Error fixes, finished deploy, notes on the structure", duration: "1–2 weeks", note: "" },
        ],
        note: "We need access to the code repository or project to diagnose it. If rebuilding beats fixing, we’ll tell you at the diagnosis.",
      },
      websites: {
        name: "Company website",
        forWhom: "Companies with no website, or one that doesn’t bring in inquiries",
        tagline: "A company site first-time visitors understand at once",
        summary: "Shows clearly what you do, why to choose you and how to get in touch.",
        body: "A website that shows clearly what your company does, why customers should choose you and how to get in touch.",
        metaDescription:
          "ABX designs and builds company websites that first-time visitors understand at once. One-page sites from ₩900,000 in 1–2 weeks.",
        includesTitle: "Three questions your site answers",
        includes: ["What your company does", "Why customers should choose you", "How to get in touch"],
        heads: { name: "Plan", scope: "Scope", price: "Price", duration: "Timeline", monthly: "" },
        plans: [
          { name: "One page", scope: "A one-page introduction, contact form, mobile-ready", duration: "1–2 weeks", note: "" },
          { name: "Brand", scope: "About 5 pages, custom design, basic search optimization", duration: "3–4 weeks", note: "" },
          { name: "More languages", scope: "Separate addresses per language and a language switcher", duration: "+1 week", note: "Add-on" },
        ],
        note: "",
      },
      "web-services": {
        name: "Web service development",
        forWhom: "Businesses that need a web store or subscription service that earns",
        tagline: "Web that runs your business",
        summary: "Online stores, subscription services (SaaS), AI services and web for your own product.",
        body: "We build online stores, subscription services (SaaS), AI services and the web for your own product.",
        metaDescription:
          "ABX builds online stores, SaaS, AI services and product websites. Online stores from ₩4,000,000 in 4–8 weeks.",
        includesTitle: "What we build",
        includes: ["Online stores", "Subscription services (SaaS)", "AI services", "Web for your own product"],
        heads: { name: "Type", scope: "Scope", price: "Price", duration: "Timeline", monthly: "" },
        plans: [
          { name: "Online store", scope: "Products, orders, payments, admin", duration: "4–8 weeks", note: "" },
          { name: "Web service MVP", scope: "Accounts, the core feature, admin", duration: "6–10 weeks", note: "" },
          { name: "SaaS · AI service", scope: "Subscription billing, permissions, AI features", duration: "10+ weeks", note: "" },
        ],
        note: "",
      },
    },
    pricing: {
      metaTitle: "Pricing",
      metaDescription:
        "Every ABX business plan and price in one place: AI work setup, AI agents, apps, app rescue, company websites and web services.",
      title: "Pricing",
      titleMuted: "Every plan, up front.",
      lead: "All prices are starting prices and exclude VAT. We confirm the final quote once we’ve agreed the scope.",
      jumpLabel: "Services",
      faqTitle: "Questions",
      faqs: [
        { q: "Do prices include VAT?", a: "No. Every price excludes VAT and is a starting price. The final quote follows once we agree the scope." },
        { q: "How does payment work?", a: "A 50% deposit when we sign, and the remaining 50% on delivery." },
        { q: "How many revisions are included?", a: "Every plan includes two rounds of revisions. Changes to the agreed scope are quoted separately." },
        { q: "What if something breaks after delivery?", a: "We fix bugs free for one month after delivery. After that, maintenance is optional, from ₩200,000/mo." },
        { q: "Who pays for AI tools and API usage?", a: "You do. AI tool subscriptions and API usage are billed to your own accounts, so you keep control of them." },
        { q: "Will an agent send messages on its own?", a: "No. Messages to people outside your company and anything that costs money run only after the person in charge approves them." },
      ],
    },
    whyAbx: {
      metaTitle: "Why ABX",
      metaDescription:
        "ABX analyses your service the way an analyst studies a company, then designs the revenue model, marketing, tech stack and strategy, and builds and ships it with an AI agent development system.",
      title: "We analyse your service like a company,",
      titleMuted: "then build and ship what the analysis says.",
      lead: "ABX is an AI solutions company. We study your service the way an investor studies a business: how it will make money, who to reach and how, and what to build it with. Then our AI agent development system builds it.",
      contact: "Request an analysis",
      seeSystem: "See the system",
      pillarsTitle: "Consulting that doesn’t stop at a report",
      pillarsSubtitle: "One team carries analysis, design and build to the end.",
      pillars: [
        {
          title: "We start like a company analysis",
          body: "Market, competitors, customers and unit economics come first. Direction comes from numbers and evidence, not hunches.",
        },
        {
          title: "We build what we conclude",
          body: "We don’t hand over a strategy deck and leave. We build and ship the product on the revenue model and stack we chose.",
        },
        {
          title: "We keep fixing it with data",
          body: "Launch is the start. Real usage data decides what to fix next, and then we ship again.",
        },
      ],
      analysisTitle: "What we analyse",
      analysisSubtitle: "Four questions, answered with evidence.",
      lookLabel: "What we look at",
      outputLabel: "What you get",
      analysis: [
        {
          area: "Revenue model",
          question: "How will it make money?",
          looks: ["Pricing structure and billing unit", "Customer lifetime value and acquisition cost", "Subscription, fee and ad models compared"],
          output: "Draft price list and revenue simulation",
        },
        {
          area: "Marketing",
          question: "Who to reach, and how?",
          looks: ["Core customers and why they buy", "Acquisition cost by channel", "Positioning and message"],
          output: "Channel priorities and a first-90-days plan",
        },
        {
          area: "Tech stack",
          question: "What should we build it with?",
          looks: ["Features and expected scale", "AI model and API costs", "Who maintains it, on what budget"],
          output: "Stack, architecture diagram and monthly running cost",
        },
        {
          area: "Strategy",
          question: "What comes first?",
          looks: ["Competitive landscape and edge", "Risks and regulation", "Launch order and metrics to track"],
          output: "Phased roadmap and success metrics",
        },
      ],
      system: {
        eyebrow: "Development system",
        title: "A team of AI agents builds. People decide.",
        body: "Once the analysis is done, AI agents with separate roles take on scoping, design, development, testing, launch and maintenance. It’s how a small team works at the speed of a large one.",
        diagramLabel: "The ABX development system",
        understanding: { name: "Blueprint", desc: "Your goals, users, data and workflows as one structure" },
        product: { name: "Scope Agent", desc: "Requirements · scope · priorities" },
        agentsLabel: "Agents by role",
        agents: [
          { name: "Design Agent", desc: "Creates and revises UX/UI" },
          { name: "Build Agent", desc: "Implements and refactors" },
          { name: "QA Agent", desc: "Tests and verifies" },
          { name: "Launch Agent", desc: "Deploys, sets up search and analytics" },
        ],
        delivery: { name: "Care Agent", desc: "Monitor · analyse · improve · ship again" },
        loop: "A continuous loop",
        humanTitle: "But AI doesn’t make every decision on its own.",
        humanBody: "Agents bring the speed; people bring the judgement and the accountability. These three always need a person’s approval.",
        gates: [
          { label: "Direction", body: "You and ABX decide together what to build." },
          { label: "Launch", body: "A person reviews the test results and decides when to ship." },
          { label: "Cost", body: "Nothing that costs money runs before it’s approved." },
        ],
      },
      audiencesTitle: "We work at your company’s size",
      audiencesSubtitle: "Same system, different starting points.",
      startHere: "Start here",
      audiences: {
        enterprise: {
          label: "Enterprises",
          title: "Companies bringing AI into real work",
          body: "We first find where AI will pay off most. Then we build agents connected to your internal systems and help your teams actually adopt them.",
        },
        startup: {
          label: "Startups",
          title: "Teams looking for product–market fit",
          body: "We test the revenue model and first customer channel with numbers, then build the MVP by the shortest path, with evidence you can take into investor meetings.",
        },
        small: {
          label: "Small companies and solo founders",
          title: "Founders doing a lot on their own",
          body: "Hand repetitive work to AI and get a website customers can find. Only as much as you need, priced up front.",
        },
      },
      faqTitle: "Questions",
      faqs: [
        {
          q: "Can I hire you for the analysis alone?",
          a: "Yes. You can take just the analysis — revenue model, marketing, stack and roadmap. Build it with ABX afterwards, or with another team.",
        },
        {
          q: "Can I trust code written by AI?",
          a: "Every change passes the QA agent’s tests, and a person reads and approves the code before it ships.",
        },
        {
          q: "How do you handle our data?",
          a: "We take only the data the analysis needs. AI tools and APIs run on your own accounts, and outside messages or anything that costs money run only after the person in charge approves them.",
        },
        {
          q: "What size of company do you work with?",
          a: "From solo founders to enterprises. Whatever the size, the order is the same: analyse, design, build, improve.",
        },
      ],
      ctaTitle: "Let us analyse your service",
      ctaBody: "Send a few lines about what you do and what’s on your mind. Within two working days we’ll reply with what we’d analyse first.",
    },
    contact: {
      metaTitle: "Talk to us",
      metaDescription:
        "Tell ABX what you need. A few lines is enough; we reply within two working days.",
      title: "Talk to us",
      lead: "A few lines is enough. We read every message and reply within two working days.",
      preferEmail: "Prefer email?",
    },
  },

  briefForm: {
    name: "Name",
    email: "Email",
    company: "Company (optional)",
    timeline: "Timeline (optional)",
    timelinePlaceholder: "e.g. launch by spring",
    kindLegend: "Which service do you need?",
    kinds: ["AI work setup", "AI agent teammate", "Mobile app development", "App rescue", "Company website", "Web service development", "Not sure yet"],
    stageLegend: "Where is it now?",
    stages: ["Just an idea", "Early design", "Something exists, needs rework", "Ready to build"],
    budgetLegend: "Budget range",
    budgets: ["Under ₩1M", "₩1M–₩5M", "₩5M–₩15M", "₩15M+", "Not sure"],
    about: "Tell us about it",
    aboutPlaceholder: "What does your business do, and what would you like to hand over?",
    submit: "Send request",
    hint: "Opens in your mail app. We reply within two working days.",
    sentBefore: "Your mail app should open with your request filled in. If not, write to",
    sentAfter: ".",
    mail: {
      subject: "Business inquiry",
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
