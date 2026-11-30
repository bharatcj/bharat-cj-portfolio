export type Project = {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  accent: "emerald" | "teal" | "green";
  surface?: "Mobile App" | "Web App" | "Platform" | "Open Source";
  personal?: boolean;
  cofounded?: boolean;
  freelance?: boolean;
  link?: string;
  linkLabel?: string;
  playStore?: string;
};

export const projects: Project[] = [
  {
    name: "NEET.info",
    tagline: "An AI counselling platform for NEET UG, NEET PG and INI-CET",
    description:
      "Co-founded, with every line of engineering mine. Three strictly isolated exam tracks carry 20 NEET UG tools, 17 NEET PG tools and a dedicated INI-CET workspace, all fed by official data: 2,800+ notices from 63 counselling authorities read every hour with OCR in English and Hindi, every MCC result since 2018 re-read behind completeness gates, and five years of AIIMS allotments matched to their printed totals. The AI Counsellor runs on Claude with lookups over our own records, web search limited to official sites and an independent fact-check on every answer, cutting replies from up to 36 seconds to 6 or less, and it answers on WhatsApp too. About 6,600 pages are generated from live data for search, Razorpay payments settle only after server-side verification, every deploy clears a 61-check security audit, and the Expo app is built in the cloud and signed for iOS with no local Mac.",
    tech: ["Next.js", "Fastify", "TypeScript", "PostgreSQL", "Redis", "Claude API", "Ollama", "Dify", "Expo RN", "Razorpay"],
    accent: "emerald",
    surface: "Platform",
    cofounded: true,
    link: "https://neet.info",
    linkLabel: "Visit site",
  },
  {
    name: "SlotItUp",
    tagline: "From local booking app to a multi-tenant salon SaaS",
    description:
      "A booking and operations platform for salons, spas, barbers and clinics that I designed and engineered end to end: a Flutter app on the Play Store, a multi-subdomain Next.js web app with a React Three Fiber 3D look that can be switched back from the server, and a FastAPI backend on PostgreSQL. Nine roles sit in four scope layers, with district scope enforced on the server. Salons run on plan tiers whose entitlements are checked on every write, with GST-ready billing, expiring wallet credit and a field-sales rewards engine with clawbacks, and every online payment settles through Razorpay with signed webhooks and idempotent refunds. Media lives in private Cloudflare R2 behind a hand-written SigV4 client, and 872 backend tests and 445 app tests pass on the live code.",
    tech: ["Flutter", "Next.js", "React Three Fiber", "FastAPI", "PostgreSQL", "Razorpay", "Cloudflare R2", "Firebase"],
    accent: "teal",
    surface: "Platform",
    personal: true,
    link: "https://slotitup.com",
    linkLabel: "Visit site",
    playStore: "https://play.google.com/store/apps/details?id=com.slotitup.app",
  },
  {
    name: "Hirrx (pre-launch)",
    tagline: "Faculty hiring for India's medical colleges, with the rules built in",
    description:
      "A hiring platform and CRM that connects doctors with NMC-recognised medical colleges, which I took from my own prototype and a 94-feature spec to production: a public jobs site, a doctor portal, a college portal and an internal team console behind one login, with nine roles and data scoped to each college and department. A rules engine checks every doctor against NMC faculty eligibility (qualification, years in grade, publications, mandatory courses) for each of 186 structured job descriptions. Private documents are stamped on every page before a college can open them, sessions carry versioned JWTs with idle limits and sign-out everywhere, and programmatic landing pages ship with JobPosting markup and canonical paths. 62 pages and 27 tables in all.",
    tech: ["Next.js", "React 19", "TypeScript", "Drizzle ORM", "MySQL", "Zod", "pdf-lib", "Vercel Cron"],
    accent: "green",
    surface: "Platform",
  },
  {
    name: "MarketNow",
    tagline: "A legacy PHP backend rebuilt as one serverless function",
    description:
      "A marketing agency site with an AI-first live chat that human agents answer from their own console. I ported its 13-endpoint PHP backend into a single Node function on Vercel while every old URL kept working through rewrites, so the prebuilt front end shipped byte for byte unchanged and the existing data, PHP-era password hashes included, carried over. The AI chat now tries three models in order through OpenRouter under strict time budgets and answers only from the agency's own facts, agents get live updates over Server-Sent Events with lossless reconnects, and rate limits, output sanitising and a CORS allowlist came in with the move. A 45-check end-to-end smoke test gated the cutover.",
    tech: ["Node.js", "Vercel Functions", "MySQL", "OpenRouter", "Server-Sent Events", "Cloudflare DNS"],
    accent: "emerald",
    surface: "Web App",
    link: "https://marketnow.in",
    linkLabel: "Visit site",
  },
  {
    name: "King of Kingdoms Law Association",
    tagline: "A bilingual one-pager with a scroll-driven 3D gavel",
    description:
      "A one-page site for a chamber of advocates practising at the Madras High Court, in English and Tamil with dark and light themes. I reworked an earlier build into a production site: a three.js scene of the scales and a gavel that strikes as you scroll, pivoting at the grip with an impact shockwave and anchored at runtime so the strike lands on screen in both languages and at every viewport, lazy-loaded with a static fallback for low-power devices and reduced motion. It ships as a static export packed into one self-contained file for shared hosting, and runs on Vercel behind Cloudflare DNS with the firm's email left untouched.",
    tech: ["Next.js", "three.js", "GSAP ScrollTrigger", "TypeScript", "Tailwind CSS", "Vercel"],
    accent: "teal",
    surface: "Web App",
    link: "https://kingofkingdomsadvocates.com",
    linkLabel: "Visit site",
  },
  {
    name: "Rudra Dental",
    tagline: "A clinic website engineered to win local search",
    description:
      "Freelance rebuild of a Chennai dental clinic's site, from heavy static HTML to a prerendered Next.js site on Vercel. Local search is the point: 41 pages built around 7 treatments, 8 articles and 21 hand-written area pages kept clear of doorway patterns, with medical structured data (Dentist, MedicalWebPage, MedicalProcedure) validated across every URL. Lighthouse SEO and Accessibility both reached 100 while mobile page weight nearly halved, GA4 conversion tracking was rebuilt and configured through the Admin API, and my own Search Console API tooling drove the indexing fixes and a keyword-cannibalisation clean-up.",
    tech: ["Next.js", "React 19", "Tailwind CSS", "JSON-LD", "GA4 Admin API", "Search Console API"],
    accent: "green",
    surface: "Web App",
    freelance: true,
    link: "https://rudradental.com",
    linkLabel: "Visit site",
  },
  {
    name: "git-unlimited-storage",
    tagline: "Open source: a private GitHub repo as your file storage backend",
    description:
      "An MIT-licensed library I extracted from a production storage layer and rebuilt for general use, with Python and Node versions that behave identically. It batches many files into one commit through the Git Data API, validates uploads by magic bytes across 15 formats while refusing SVG and other active content, rejects path traversal and polyglot files, retries with backoff that honours Retry-After, and signs time-limited URLs with HMAC. It ships with a CLI, FastAPI and Express reference servers, 77 offline tests and CI across Python 3.10 to 3.13 and Node 18 to 22.",
    tech: ["Python", "httpx", "Node.js", "Git Data API", "HMAC URLs", "pytest", "GitHub Actions"],
    accent: "emerald",
    surface: "Open Source",
    link: "https://github.com/bharatcj/git-unlimited-storage",
    linkLabel: "View on GitHub",
  },
  {
    name: "Venue & Events Booking Platform",
    tagline: "One booking platform, four product surfaces",
    description:
      "A production party-and-venue booking platform: venue discovery, table & event bookings, group bookings and payouts. I led engineering across the React web app, Flutter customer and partner apps, and the CodeIgniter plus Node backends, authoring nearly half of all engineering commits.",
    tech: ["PHP", "Node.js", "React", "Flutter", "MySQL", "WebSockets"],
    accent: "teal",
    surface: "Platform",
  },
  {
    name: "Customer Super-App",
    tagline: "One Flutter app for bookings, tables, events and carnivals",
    description:
      "A production Flutter super-app, a monorepo of feature packages sharing one shell. Discovery feed, reels, venue and table booking, group and event bookings, bidding flows, a wallet and branded payments, all behind a flavor-driven build pipeline (production, QA, staging, develop) with Melos and FVM for multi-package orchestration.",
    tech: ["Flutter", "Dart", "Melos", "FVM", "Firebase", "REST"],
    accent: "green",
    surface: "Mobile App",
  },
  {
    name: "Partner App",
    tagline: "The business-owner mobile surface, from bookings to accounting",
    description:
      "A production Flutter app for venue owners: table and group-booking management, event creation, cost-to-bid and bid handling, menu management, wallet and accounting, artist hiring, brand setup, subscriptions, reviews and call support. Same flavor-driven Melos monorepo as the customer app, sharing domain and data packages.",
    tech: ["Flutter", "Dart", "Melos", "FVM", "Firebase", "REST"],
    accent: "emerald",
    surface: "Mobile App",
  },
  {
    name: "Unified Payments & Wallet",
    tagline: "Four gateways, one checkout",
    description:
      "Single payment flow spanning Razorpay, Paytm, Stripe and Easebuzz with wallet co-funding, coupon engine, reward issuance and S2S webhook firewalling, engineered so gateway callbacks bypass the strict API firewall without weakening it.",
    tech: ["Razorpay", "Paytm", "Stripe", "Easebuzz", "MySQL"],
    accent: "teal",
    surface: "Platform",
  },
  {
    name: "AI Call Intelligence",
    tagline: "Every sales call, transcribed and summarized",
    description:
      "Call-center pipeline that pulls Smartflo recordings, transcribes them with AssemblyAI, summarizes with a locally-hosted LLM (Ollama), and emails AI-generated daily reports through an async queue with retry workers.",
    tech: ["Python", "AssemblyAI", "Ollama", "PHP", "Cron"],
    accent: "green",
    surface: "Platform",
  },
  {
    name: "WhatsApp AI Concierge",
    tagline: "A bot that actually holds a conversation",
    description:
      "WhatsApp bot on Meta Cloud API wired to Dify AI: persistent conversation sessions, message deduplication, per-user queues, typing indicators and full conversation logging to MySQL.",
    tech: ["Node.js", "Meta Cloud API", "Dify AI", "MySQL"],
    accent: "emerald",
    surface: "Platform",
  },
  {
    name: "Encrypted DB Backup System",
    tagline: "Sleep-at-night database insurance",
    description:
      "Solo-built backup platform: AES-256-GCM encrypted MySQL dumps shipped to Cloudflare R2 with daily/weekly/monthly retention, TOTP-MFA dashboard, one-click restore, audit logs and email health reports.",
    tech: ["Node.js", "AES-256-GCM", "Cloudflare R2", "TOTP MFA"],
    accent: "teal",
    surface: "Web App",
  },
  {
    name: "Infrastructure Security Overhaul",
    tagline: "46 hardening items, zero downtime",
    description:
      "Re-architected the platform's perimeter: VPN-only admin domain, public/partner gateway segmentation, automated SSL via Cloudflare DNS-01, Apache hardening, centralized API firewall with app-secret validation, all while keeping payments and 16 cron automations running.",
    tech: ["Linux", "Apache", "Cloudflare", "Pritunl VPN", "Certbot"],
    accent: "green",
    surface: "Platform",
  },
];
