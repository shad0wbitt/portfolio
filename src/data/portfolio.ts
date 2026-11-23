import { privateProjects } from "./private-projects";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  tag: string; // short category shown on cards and detail pages
  description: string[];
  role: string;
  year: string;
  stack: string[];
  features: string[];
  repoUrl?: string; // omitted when the work is private — no source link is rendered
  liveUrl?: string;
  accent: string; // gradient used for the card/hero visual
  image?: string; // thumbnail in /public/projects; the gradient is the fallback
  featured?: boolean;
  private?: boolean; // NDA work: card is public, code and repo are not
};

export const profile = {
  name: "Abdul Rehman",
  role: "Software Developer",
  location: "Lahore, Pakistan",
  bio: "I build web applications and AI systems — Flask and FastAPI backends, React frontends, RAG pipelines over private docs, and MCP tool servers that let LLM clients drive real systems.",
  email: "nomi66623@gmail.com",
  github: "https://github.com/shad0wbitt",
  githubHandle: "shad0wbitt",
  avatar: "/github-avatar.jpg",
  heroArt: "/purple-swirl.jpg",
};

export const skills = [
  { name: "Python", level: 90 },
  { name: "Flask", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "React", level: 80 },
  { name: "TypeScript", level: 70 },
  { name: "HTML / CSS", level: 90 },
  { name: "SQL / SQLite", level: 75 },
  { name: "Tailwind CSS", level: 85 },
  { name: "RAG / Vector Search", level: 82 },
  { name: "MCP Tool Servers", level: 78 },
];

const publicProjects: Project[] = [
  {
    slug: "roomkit",
    title: "Roomkit",
    tag: "AI, product",
    tagline: "Drop a colour on a wall and get the room back, repainted",
    description: [
      "Roomkit takes a photo of a room and repaints the walls you pick. Drop a colour on a wall, press Render, and roughly a minute later the same room comes back in that colour — furniture, window light, perspective and shadows untouched.",
      "The backend is FastAPI calling an image model through OpenRouter (ByteDance Seedream 5.0 Flash). Every colour the user marked travels in a single request with the original photo, so a room costs one billed image instead of one per wall, and the prompt pins the exact hex values while forbidding changes to anything that is not a named wall.",
      "History is a SQLite file with the before and after images stored beside it, so past renders survive restarts and open straight from a URL. A cache keyed on the photo and its paints answers a repeat render for free, an access-key gate keeps the billed endpoint behind a cookie, and the Next.js frontend reaches Python through a same-origin /api rewrite — no CORS, and no key in the browser.",
      "It runs on a VPS as two systemd services behind nginx and Cloudflare, with the Python API bound to loopback so only the frontend can reach it.",
    ],
    role: "Solo developer",
    year: "2026",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "OpenRouter",
      "SQLite",
    ],
    features: [
      "Drop-in colour marking on the photo, mouse and touch, with undo and an eight-wall cap",
      "One billed image per room: every chosen hex travels in a single model call",
      "Render history in SQLite with both images, cost, and elapsed time per generation",
      "Cache keyed on photo plus paints, so the same room renders again for free",
      "Access-key gate with a 30-day cookie on the endpoint that costs money",
      "Same-origin /api rewrite keeps the Python origin out of the browser",
    ],
    liveUrl: "https://roomkit.scriptro.com",
    accent: "from-orange-400/40 via-rose-500/20 to-amber-300/30",
    image: "/images/roomkit.jpg",
    featured: true,
  },
  {
    slug: "voice-engine",
    title: "Voice Engine",
    tag: "AI, audio",
    tagline: "Turn a script into natural speech, straight from the browser",
    description: [
      "A text-to-speech app: paste a script, press Generate, and the audio plays in the page a few seconds later. Every generation is kept in a local history you can replay or delete.",
      "The backend is FastAPI calling OpenRouter's speech endpoint (Fish Audio s2.1-pro), which returns raw mp3 bytes that get written to disk and streamed back to the browser as a blob.",
      "History lives in SQLite through Python's standard library — no ORM, no migration tooling, and no build step for the frontend. Every API route requires the access key from .env, and failed generations are stored too, with the provider's error message, so breakage stays visible instead of silent.",
      "Cost and failure are part of the interface rather than an afterthought: each generation records how long the round trip took and how large the resulting file is, and a failed run keeps the provider's message instead of disappearing from the list. The frontend is plain JavaScript against a handful of JSON routes, so the whole app can be read in an afternoon — which matters more than a framework when the person maintaining it may be you.",
      "Routing is deliberately boring: one POST creates the audio, one GET streams it back, and the page never holds a provider credential. Because the mp3 is written to disk before it is served, a reload replays the same file instead of generating — and billing — a second time. Deleting a generation removes the row and the file together, so the history does not grow into a directory nobody can reconcile.",
      "Generation is capped per run and the key is checked on every route, which keeps a public page from turning into an open invoice. The UI shows the request in flight, the file size when it lands, and a plain error when the provider refuses — three states that are easy to skip and expensive to debug later.",
    ],
    role: "Solo developer",
    year: "2026",
    stack: ["Python", "FastAPI", "OpenRouter", "SQLite", "JavaScript"],
    features: [
      "Script-to-speech generation through OpenRouter's text-to-speech endpoint",
      "Built-in player that plays the fresh mp3 as a blob — no file juggling",
      "Generation history with timestamp, size, and round-trip time",
      "Failed runs kept with the provider's error message for real debugging",
      "Access-key gate on every route; the app refuses to start without it",
    ],
    repoUrl: "https://github.com/shad0wbitt/VOICE-ENGINE",
    accent: "from-emerald-400/40 via-teal-500/20 to-cyan-300/30",
    image: "/images/voice-engine.jpg",
    featured: true,
  },
  {
    slug: "ai-studio-site",
    title: "AI Studio Site",
    tag: "Website, design",
    tagline: "This portfolio — an editorial React build",
    description: [
      "The site you're looking at: a multi-page portfolio rebuilt around an editorial design system — oversized type, a rotating portrait aperture, and surfaces that shift from near-black to lavender as you scroll.",
      "Every page shares one language: Gabarito for display, Onest for body, a single purple accent, 28px surfaces and badges, and hairline rules instead of borders. The design follows the free Onda template by 8B, rebuilt in React, Vite and Tailwind.",
      "Motion is deliberately light: a CSS-only hero entrance, an IntersectionObserver reveal pass, and a scroll-driven progress ring that makes the process legible instead of decorative.",
      "The build is deliberately small: one React tree, a typed data file per collection, and Tailwind classes composed into a short list of components — card, badge, section head, method ring. Project copy lives in those data files, so adding a case study is a data edit rather than a layout change, and every page renders from the same typography and spacing scale. Fonts load once with display swap, imagery sits in fixed-ratio frames so the layout does not jump, and the reveal pass is skipped entirely when the visitor prefers reduced motion.",
      "Case studies are the point of the redesign: each project page answers what the thing is, what decisions shaped it, and what it runs on, in the same order every time. The layout is a single column on phones and a two-column grid on wide screens, and the aside carries the stack and the links, so the reading order stays logical even when the grid changes. Nothing is fetched from a CMS, which keeps the site fast and the content honest — it ships when the code does.",
      "The private work is published without client names: the problem and the decisions are real, the specifics are removed, and each card says plainly that it is an NDA engagement. That is a deliberate trade — a portfolio that overstates access is worse than one that describes the shape of the work.",
    ],
    role: "Solo developer",
    year: "2026",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router"],
    features: [
      "Multi-page routing with project detail pages",
      "Editorial type system and lavender surfaces",
      "Scroll-reveal motion with reduced-motion fallbacks",
      "Rotating hero and footer portrait apertures",
      "Sticky method ring driven by scroll progress",
    ],
    accent: "from-violet-400/40 via-fuchsia-500/20 to-pink-300/30",
    image: "/images/ai-studio-site.jpg",
    featured: true,
  },
  {
    slug: "ushabti",
    title: "Ushabti",
    tag: "AI, agents",
    tagline: "A modular, recipe-driven AI agent harness in Rust",
    description: [
      "Ushabti is a composable agent harness: you describe what you want in a recipe.yaml — provider, tools, memory, guardrails, channels, system prompt — and the harness assembles itself from those modules instead of shipping one fixed agent.",
      "The core is a Rust agent loop with streaming, parallel tool calls, retries and cancellation, over a small set of built-in tools (read_file, edit_file, bash, glob, grep, patch, web_fetch) plus any MCP server reachable over stdio or streamable HTTP, with namespaced tools.",
      "Approvals live in the core with timeout and deny-by-default, sessions persist in SQLite and resume, and guardrails cover a spend cap and PII redaction. There is a terminal UI in ratatui, a desktop app, and a daemon (harnessd) exposing WebSocket and REST, plus eval replay and regression reports.",
      "Memory safety, a single static binary, low idle memory and strong typing across CLI, TUI, desktop and daemon are the reasons it is Rust rather than Python. Prebuilt binaries ship with checksums, and it builds from source with cargo.",
    ],
    role: "Solo developer",
    year: "2026",
    stack: ["Rust", "Tokio", "SQLite", "ratatui", "WebSocket", "MCP"],
    features: [
      "Recipe-driven composition: provider, tools, memory, guardrails, channels, prompt",
      "Agent loop with streaming, parallel tool calls, retries, cancellation",
      "Built-in tools plus MCP client (stdio and streamable HTTP) with namespaced tools",
      "Approvals in core with timeout and deny-by-default",
      "Sessions persisted in SQLite with resume",
      "Guardrails: spend cap and PII redaction",
      "Terminal UI, desktop app, and daemon with WebSocket + REST",
      "Eval replay and regression reports",
    ],
    repoUrl: "https://github.com/shad0wbitt/Ushabti",
    accent: "from-amber-400/40 via-orange-500/20 to-yellow-300/30",
    image: "/images/ushabti.jpg",
    featured: true,
  },
];

export const projects: Project[] = [...publicProjects, ...privateProjects];

export const featuredProjects = projects.filter((p) => p.featured);

export type Service = {
  slug: string;
  title: string;
  short: string; // one-liner for cards/teasers
  description: string;
  deliverables: string[];
  tags: string[];
  icon: "workflow" | "chat" | "data" | "agents";
};

export const services: Service[] = [
  {
    slug: "workflow-automation",
    title: "Workflow Automation",
    tags: ["Audits", "Scripts", "Integrations", "Alerts"],
    short:
      "Replace the copy-paste routine — scripts and integrations that run your repetitive work for you.",
    description:
      "If your team does the same thing every day by hand — moving data between tools, generating reports, renaming files, sending follow-ups — I map the workflow and rebuild it as reliable automation. Python and Flask on the backend, scheduled jobs, and clean hooks into the SaaS tools you already use.",
    deliverables: [
      "Workflow audit: where the hours actually go",
      "Event- and schedule-driven automation scripts",
      "Integrations with email, sheets, CRMs, and internal APIs",
      "Logging and alerts so failures never fail silently",
      "Handoff docs so your team can maintain it",
    ],
    icon: "workflow",
  },
  {
    slug: "ai-chatbots",
    title: "AI Chatbots & Assistants",
    tags: ["RAG", "MCP", "Chat UI", "Guardrails"],
    short:
      "Support and internal assistants grounded in your own docs, not generic answers.",
    description:
      "Custom assistants built on LLM APIs and grounded in your own content — product docs, FAQs, tickets, internal wikis. Retrieval-augmented so answers cite real sources, with guardrails for tone and scope. Deploy as a website widget, Slack bot, or standalone page — and expose the same retrieval layer to any MCP-compatible client (Claude, IDE agents, internal tools).",
    deliverables: [
      "RAG pipeline: chunking, embeddings, hybrid search, reranking",
      "MCP server exposing your docs and tools to LLM clients",
      "Chat UI or integration into your existing product",
      "Escalation path to a human when the bot is unsure",
      "Analytics on what users actually ask",
      "Prompt and cost tuning before launch",
    ],
    icon: "chat",
  },
  {
    slug: "data-pipelines",
    title: "Data Collection & Pipelines",
    tags: ["Scrapers", "ETL", "SQL", "Scheduling"],
    short:
      "Scrapers, ETL jobs, and clean datasets delivered on a schedule.",
    description:
      "Recurring data work automated end to end: collecting from APIs and websites, cleaning and deduplicating, then loading into the database or spreadsheet your team uses. Built with Python and SQLAlchemy — the same stack as my Voice Engine backend — with retry logic and validation baked in.",
    deliverables: [
      "Scrapers and API collectors with rate limiting",
      "Cleaning, dedup, and validation rules",
      "Scheduled runs with failure notifications",
      "SQLite or SQL storage with a query-friendly schema",
      "CSV / JSON / webhook exports downstream",
    ],
    icon: "data",
  },
  {
    slug: "ai-agents",
    title: "AI Agents & Internal Tools",
    tags: ["Agents", "Tool use", "Dashboards", "Review"],
    short:
      "Multi-step AI agents paired with small tools your team uses daily.",
    description:
      "When one prompt isn't enough: agents that plan, call tools, and complete multi-step tasks — triaging tickets, drafting replies, summarizing threads, filling forms. Tools are wrapped as MCP servers, so the same integrations work across Claude, ChatGPT, and your own agents instead of being locked to one vendor. Paired with lightweight React frontends so your team drives it from a real interface instead of a terminal.",
    deliverables: [
      "MCP tool servers over your DB, search, email, and internal APIs",
      "Agent with tool access (search, DB, email, your APIs)",
      "Human-in-the-loop review before anything is sent",
      "React dashboard to run and monitor agents",
      "Cost and latency budget agreed up front",
      "Iteration pass on real usage data",
    ],
    icon: "agents",
  },
];

export const serviceProcess = [
  {
    step: "01",
    title: "Audit",
    body: "We map the workflow and count the hours it costs you today.",
  },
  {
    step: "02",
    title: "Prototype",
    body: "A working slice in days, not months — validated on your real data.",
  },
  {
    step: "03",
    title: "Automate",
    body: "Production build with logging, alerts, and failure handling.",
  },
  {
    step: "04",
    title: "Handoff",
    body: "Docs, a walkthrough, and support so your team owns it.",
  },
];
