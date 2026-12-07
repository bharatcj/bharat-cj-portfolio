export type ProjectCategory = "Platforms" | "AI" | "Web" | "Mobile" | "Infra & Security" | "Open Source";

export type Project = {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  categories: ProjectCategory[];
  surface: string;
  badge?: "Personal Project" | "Freelance" | "Built for the owner" | "Open Source";
  status?: "Live" | "Pre-launch" | "Soft launch";
  link?: string;
  linkLabel?: string;
  playStore?: string;
};

export const projectFilters: ("All" | ProjectCategory)[] = [
  "All",
  "Platforms",
  "AI",
  "Web",
  "Mobile",
  "Infra & Security",
  "Open Source",
];

export const projects: Project[] = [
  {
    name: "NEET.today",
    tagline: "A NEET UG and PG news site where every story links to its sources",
    description:
      "Part of the NEET.info family. A news job runs every 15 minutes, groups reports about the same event into one story and links every source it draws on, keeping only the headline, a summary and the link. Each story gets an automatically written Summary and Explanation box (key takeaway, what changed, what it means for students, next steps) with a button to the right official site, and every draft is checked before it is saved: no number that is not in the source report, no copied lines, no guarantees. A draft that fails is rewritten once and otherwise falls back to a standard explanation; at release, 183 of 183 live stories carried their own summary. Twelve NEET sections, a counselling deadline calendar, Rumor Watch, an Ask AI feature that answers UG and PG questions with linked sources, and reader accounts with saved stories, data download and account deletion.",
    tech: ["Next.js", "Vercel", "Scheduled ingestion", "LLM output checks", "Source grouping", "Reader accounts"],
    categories: ["Platforms", "AI", "Web"],
    surface: "News Platform",
    status: "Live",
    link: "https://neet.today",
    linkLabel: "Visit site",
  },
  {
    name: "SlotItUp",
    tagline: "From local booking app to a multi-tenant salon SaaS",
    description:
      "A booking and operations platform for salons, spas, barbers and clinics that I designed and engineered end to end: a Flutter app on the Play Store, a multi-subdomain Next.js web app with a React Three Fiber 3D look that can be switched back from the server, and a FastAPI backend on PostgreSQL. Nine roles sit in four scope layers, with district scope enforced on the server. Salons run on plan tiers whose entitlements are checked on every write, with GST-ready billing, expiring wallet credit and a field-sales rewards engine with clawbacks, and every online payment settles through Razorpay with signed webhooks and idempotent refunds. Media lives in private Cloudflare R2 behind a hand-written SigV4 client, and 872 backend tests and 445 app tests pass on the live code.",
    tech: ["Flutter", "Next.js", "React Three Fiber", "FastAPI", "PostgreSQL", "Razorpay", "Cloudflare R2", "Firebase"],
    categories: ["Platforms", "Mobile", "Web"],
    surface: "SaaS Platform",
    badge: "Personal Project",
    status: "Live",
    link: "https://slotitup.com",
    linkLabel: "Visit site",
    playStore: "https://play.google.com/store/apps/details?id=com.slotitup.app",
  },
  {
    name: "Hirrx",
    tagline: "Hiring for medical colleges and hospitals, two product lines in one codebase",
    description:
      "A hiring platform with two lines, running on sample data ahead of launch. Hirrx Faculty connects doctors with medical colleges for faculty and resident posts, with a live NMC eligibility check across 31 departments. Hirrx Workforce lets hospitals hire by placement, bulk hiring or contract staffing, and runs the contract side end to end: monthly attendance, a six-step payroll, payslips, invoices, renewals and replacements, with the hiring rules enforced in the product. One Next.js 16, React 19 and TypeScript codebase serves the public site, four portals and an internal operations console over 47 MySQL tables, and each of its 14 roles sees only its own screens and data. Bank and ID numbers are encrypted and shown only as their last four digits, every view of another person's document is logged, and each release passes 39 automated tests and 55 live checks.",
    tech: ["Next.js 16", "React 19", "TypeScript", "MySQL", "Drizzle ORM", "Tailwind CSS", "Vercel"],
    categories: ["Platforms", "Web"],
    surface: "Hiring Platform",
    status: "Pre-launch",
  },
  {
    name: "PaschimBanga.io",
    tagline: "A bilingual English and Bengali news desk for West Bengal",
    description:
      "Engineered for the site's owner, on top of a front end from the site's design team. A PHP news desk runs on cron every 15 minutes, reads 46 RSS feeds from 39 publishers, sorts reports into four desks, groups coverage of the same story in MySQL and publishes one data file the page loads, so every story credits and links its publisher while each publisher's robots rules and feed terms are respected. Briefs are written in the site's own words with every source linked and a copy check against the originals, and each brief and headline gets a Bengali version that must keep every number and pass script and length checks before it goes up. I also built the one-tap language switch, search in both scripts, a Data Desk of open-data figures, cookie-free partner ads in four formats and the move to a new design with a page for every story. One measured performance pass took phone scrolling from about 60 to about 112 frames a second.",
    tech: ["PHP", "MySQL", "Cron", "RSS ingestion", "JavaScript", "SSH releases"],
    categories: ["Platforms", "Web"],
    surface: "News Platform",
    badge: "Built for the owner",
    status: "Soft launch",
  },
  {
    name: "MarketNow",
    tagline: "A legacy PHP backend rebuilt as one serverless function",
    description:
      "A marketing agency site with an AI-first live chat that human agents answer from their own console. I ported its 13-endpoint PHP backend into a single Node function on Vercel while every old URL kept working through rewrites, so the prebuilt front end shipped byte for byte unchanged and the existing data, PHP-era password hashes included, carried over after a full backup. The AI chat now tries three models in order through OpenRouter under strict time budgets and answers only from the agency's own facts, agents get live updates over Server-Sent Events with lossless reconnects, and rate limits, output sanitising and a CORS allowlist came in with the move. A 45-check end-to-end smoke test gated the cutover.",
    tech: ["Node.js", "Vercel Functions", "MySQL", "OpenRouter", "Server-Sent Events", "Cloudflare DNS"],
    categories: ["Web", "AI"],
    surface: "Web App",
    status: "Live",
    link: "https://marketnow.in",
    linkLabel: "Visit site",
  },
  {
    name: "King of Kingdoms Law Association",
    tagline: "A bilingual one-pager with a scroll-driven 3D gavel",
    description:
      "A one-page site for a chamber of advocates practising at the Madras High Court, in English and Tamil with dark and light themes. I reworked an earlier build into a production site: a three.js scene of the scales and a gavel that strikes as you scroll, pivoting at the grip with an impact shockwave and anchored at runtime so the strike lands on screen in both languages and at every viewport, lazy-loaded with a static fallback for low-power devices and reduced motion. It ships as a static export packed into one self-contained file for shared hosting, and runs on Vercel behind Cloudflare DNS with the firm's email left untouched.",
    tech: ["Next.js", "three.js", "GSAP ScrollTrigger", "TypeScript", "Tailwind CSS", "Vercel"],
    categories: ["Web"],
    surface: "Web App",
    status: "Live",
    link: "https://kingofkingdomsadvocates.com",
    linkLabel: "Visit site",
  },
  {
    name: "Rudra Dental",
    tagline: "A clinic website engineered to win local search",
    description:
      "Freelance rebuild of a Chennai dental clinic's site, from heavy static HTML to a prerendered Next.js site on Vercel. Local search is the point: 41 pages built around 7 treatments, 8 articles and 21 hand-written area pages kept clear of doorway patterns, with medical structured data (Dentist, MedicalWebPage, MedicalProcedure) validated across every URL. Lighthouse SEO and Accessibility both reached 100 while mobile page weight nearly halved, GA4 conversion tracking was rebuilt and configured through the Admin API, and my own Search Console API tooling drove the indexing fixes and a keyword-cannibalisation clean-up.",
    tech: ["Next.js", "React 19", "Tailwind CSS", "JSON-LD", "GA4 Admin API", "Search Console API"],
    categories: ["Web"],
    surface: "Web App",
    badge: "Freelance",
    status: "Live",
    link: "https://rudradental.com",
    linkLabel: "Visit site",
  },
  {
    name: "git-unlimited-storage",
    tagline: "A private GitHub repo as your file storage backend",
    description:
      "An MIT-licensed library I extracted from a production storage layer and rebuilt for general use, with Python and Node versions that behave identically. It batches many files into one commit through the Git Data API, validates uploads by magic bytes across 15 formats while refusing SVG and other active content, rejects path traversal and polyglot files, retries with backoff that honours Retry-After, and signs time-limited URLs with HMAC. It ships with a CLI, FastAPI and Express reference servers, 77 offline tests and CI across Python 3.10 to 3.13 and Node 18 to 22.",
    tech: ["Python", "httpx", "Node.js", "Git Data API", "HMAC URLs", "pytest", "GitHub Actions"],
    categories: ["Open Source"],
    surface: "Library",
    badge: "Open Source",
    link: "https://github.com/bharatcj/git-unlimited-storage",
    linkLabel: "View on GitHub",
  },
  {
    name: "AI Document Intelligence",
    tagline: "OCR, GPT-4 and Whisper pipelines for documents and audio",
    description:
      "Document and audio intelligence for US clients: OCR plus GPT-4 and Whisper pipelines that read PDFs and recordings at 95% extraction accuracy with 66% faster transcription, OpenCV selfie-ID verification, and an Elasticsearch search across 10K+ documents with 40% faster retrieval.",
    tech: ["Python", "OpenAI / GPT-4", "Whisper", "OpenCV", "Tesseract", "Elasticsearch"],
    categories: ["AI"],
    surface: "AI Pipeline",
  },
  {
    name: "Venue & Events Booking Platform",
    tagline: "One booking platform, four product surfaces",
    description:
      "A production party-and-venue booking platform: venue discovery, table and event bookings, group bookings and payouts. I led engineering across the React web app, Flutter customer and partner apps, and the CodeIgniter plus Node backends, authoring nearly half of all engineering commits.",
    tech: ["PHP", "Node.js", "React", "Flutter", "MySQL", "WebSockets"],
    categories: ["Platforms"],
    surface: "Platform",
  },
  {
    name: "Customer Super-App",
    tagline: "One Flutter app for bookings, tables, events and carnivals",
    description:
      "A production Flutter super-app, a monorepo of feature packages sharing one shell. Discovery feed, reels, venue and table booking, group and event bookings, bidding flows, a wallet and branded payments, all behind a flavor-driven build pipeline (production, QA, staging, develop) with Melos and FVM for multi-package orchestration.",
    tech: ["Flutter", "Dart", "Melos", "FVM", "Firebase", "REST"],
    categories: ["Mobile"],
    surface: "Mobile App",
  },
  {
    name: "Partner App",
    tagline: "The business-owner mobile surface, from bookings to accounting",
    description:
      "A production Flutter app for venue owners: table and group-booking management, event creation, cost-to-bid and bid handling, menu management, wallet and accounting, artist hiring, brand setup, subscriptions, reviews and call support. Same flavor-driven Melos monorepo as the customer app, sharing domain and data packages.",
    tech: ["Flutter", "Dart", "Melos", "FVM", "Firebase", "REST"],
    categories: ["Mobile"],
    surface: "Mobile App",
  },
  {
    name: "Unified Payments & Wallet",
    tagline: "Four gateways, one checkout",
    description:
      "Single payment flow spanning Razorpay, Paytm, Stripe and Easebuzz with wallet co-funding, coupon engine, reward issuance and S2S webhook firewalling, engineered so gateway callbacks bypass the strict API firewall without weakening it.",
    tech: ["Razorpay", "Paytm", "Stripe", "Easebuzz", "MySQL"],
    categories: ["Platforms"],
    surface: "Platform",
  },
  {
    name: "AI Call Intelligence",
    tagline: "Every sales call, transcribed and summarized",
    description:
      "Call-center pipeline that pulls Smartflo recordings, transcribes them with AssemblyAI, summarizes with a locally-hosted LLM (Ollama), and emails AI-generated daily reports through an async queue with retry workers.",
    tech: ["Python", "AssemblyAI", "Ollama", "PHP", "Cron"],
    categories: ["AI"],
    surface: "AI Pipeline",
  },
  {
    name: "WhatsApp AI Concierge",
    tagline: "A bot that actually holds a conversation",
    description:
      "WhatsApp bot on Meta Cloud API wired to Dify AI: persistent conversation sessions, message deduplication, per-user queues, typing indicators and full conversation logging to MySQL.",
    tech: ["Node.js", "Meta Cloud API", "Dify AI", "MySQL"],
    categories: ["AI"],
    surface: "AI Product",
  },
  {
    name: "ISO Management Portal",
    tagline: "Adopted across 20 TATA plants and offices",
    description:
      "Led end-to-end development of the ISO management system for TATA Consumer Products, adopted across 20 plants and offices on annual contracts. It standardized management processes and cut paperwork and operational costs, with audit tooling and a voice-command interface built in.",
    tech: ["PHP", "Laravel", "JavaScript", "SQL"],
    categories: ["Platforms", "Web"],
    surface: "Enterprise Platform",
  },
  {
    name: "Encrypted DB Backup System",
    tagline: "Sleep-at-night database insurance",
    description:
      "Solo-built backup platform: AES-256-GCM encrypted MySQL dumps shipped to Cloudflare R2 with daily, weekly and monthly retention, a TOTP-MFA dashboard, one-click restore, audit logs and email health reports.",
    tech: ["Node.js", "AES-256-GCM", "Cloudflare R2", "TOTP MFA"],
    categories: ["Infra & Security"],
    surface: "Web App",
  },
  {
    name: "Infrastructure Security Overhaul",
    tagline: "46 hardening items, zero downtime",
    description:
      "Re-architected the platform's perimeter: VPN-only admin domain, public and partner gateway segmentation, automated SSL via Cloudflare DNS-01, Apache hardening and a centralized API firewall with app-secret validation, all while keeping payments and 16 cron automations running.",
    tech: ["Linux", "Apache", "Cloudflare", "Pritunl VPN", "Certbot"],
    categories: ["Infra & Security"],
    surface: "Platform",
  },
];
