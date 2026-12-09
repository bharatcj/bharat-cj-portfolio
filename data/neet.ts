export type NeetStat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
};

export const neet = {
  url: "https://neet.info",
  title: "NEET.info,",
  accent: "end to end.",
  description:
    "An AI counselling platform for NEET UG, NEET PG and INI-CET that I lead as CTO and build alone, from the government data pipelines to the counsellor, the payments and the\u00a0app.",
  pipeline: [
    {
      stage: "Sources",
      nodes: [
        { title: "63 counselling authorities", detail: "2,800+ official notices, read every hour" },
        { title: "MCC results since 2018", detail: "Every round re-read with self checks" },
        { title: "AIIMS documents", detail: "Each file matched to its sha256" },
      ],
    },
    {
      stage: "Ingestion",
      nodes: [
        { title: "Position-aware PDF parsing", detail: "Sideways tables read at 99%" },
        { title: "OCR in English and Hindi", detail: "Scanned notices become text" },
        { title: "Completeness gates", detail: "Nothing publishes until it adds up" },
      ],
    },
    {
      stage: "Ground truth",
      nodes: [
        { title: "State PG data", detail: "27 states and union territories" },
        { title: "Fees, bonds and stipends", detail: "Every figure linked to its source" },
        { title: "Three isolated tracks", detail: "UG, PG and INI-CET never mix" },
      ],
    },
    {
      stage: "Surfaces",
      nodes: [
        { title: "AI Counsellor", detail: "Web and WhatsApp, fact-checked" },
        { title: "37 counselling tools", detail: "Rank scans to a backtested optimizer" },
        { title: "6,600+ search pages", detail: "Colleges, states and every notice" },
      ],
    },
  ],
  stats: [
    { value: 37, label: "Counselling tools", detail: "20 for NEET UG and 17 for NEET PG, plus an INI-CET workspace" },
    { value: 2800, suffix: "+", label: "Official notices", detail: "From 63 counselling authorities, read every hour" },
    { value: 6600, suffix: "+", label: "Pages from live data", detail: "Every college, specialty, state and notice" },
    { value: 120, suffix: "K+", label: "State PG closing ranks", detail: "109 state years across 27 states and union territories" },
    { value: 27, suffix: "K+", label: "AIIMS allotments", detail: "Nine sessions, loaded only when AIIMS's printed totals match" },
    { value: 98, suffix: "/100", label: "Backtest hit rate", detail: "Seats the PG Choice Optimizer marks likely, won on past counselling" },
    { value: 16, suffix: "/16", label: "Planted errors caught", detail: "Invented lines the counsellor's fact check removed in its benchmark" },
    { value: 61, label: "Security checks", detail: "Cleared by every deploy before it goes live" },
  ] as NeetStat[],
  modules: [
    {
      kicker: "AI Counsellor",
      title: "Grounded answers, checked line by line",
      body: "Runs on Claude over our own records, with web search limited to official sites. A second model in a self-hosted Dify then checks every line against the source notices and strips anything unsupported, and an hourly canary plants a false fee to prove the check still catches it. Answers fell from up to 36 seconds to between 2 and 6.",
    },
    {
      kicker: "WhatsApp",
      title: "The same counsellor, one message away",
      body: "Students get the same checked answer on WhatsApp, with up to three sources. It remembers rank and category, answers in Hinglish when the student writes Hinglish, and reads photos and PDFs once into a short note without ever keeping the file.",
    },
    {
      kicker: "Official data",
      title: "Government data, read every hour",
      body: "Notices from 63 counselling authorities are read hourly, with OCR for scanned and Hindi ones. MCC's sideways-printed allotment PDFs are parsed by column position at a 99 percent read rate, every result since 2018 is re-read with self checks, and a row that can't be read stays a visible gap, never a guess.",
    },
    {
      kicker: "Sourced records",
      title: "Every figure carries its source",
      body: "State PG data spans 109 state years across 27 states and union territories. Fees come from 18 official fee books, each checked by SHA-256 against the authority's own file, bond terms for 22 states cite 436 documents, and a list that fails its checks is refused instead of published.",
    },
    {
      kicker: "INI-CET",
      title: "A third exam, from AIIMS's own files",
      body: "INI-CET runs as its own isolated track, built only from documents on AIIMS's server, each matched to its recorded sha256. 27,000+ allotments over nine sessions loaded only after every total matched what AIIMS prints, and a result that disagrees is refused automatically.",
    },
    {
      kicker: "Choice Optimizer",
      title: "Advice that is backtested first",
      body: "The PG Choice Optimizer judges every seat by where it is expected to close next round, keeps the student's branch order first and shows each fee against a limit. Replayed on the 2023, 2024 and 2025 counselling, seats it marked likely were won 98 to 99 times in 100.",
    },
    {
      kicker: "Search",
      title: "6,600+ pages built from live data",
      body: "Every college, specialty, state and official notice has its own page, generated from first-party data and refreshed as it changes. AI notice summaries are kept only when every date and number appears in the notice, and the key pages score 100 in Lighthouse for search and accessibility.",
    },
    {
      kicker: "Payments & security",
      title: "Verified payments, audited releases",
      body: "A plan unlocks only after the server asks Razorpay itself whether the money arrived, so a faked success message opens nothing. Every deploy clears a 61-check security audit and goes live with zero downtime and a one-command rollback, and rate limits stop a cookieless scraper after about 100 records.",
    },
    {
      kicker: "Mobile",
      title: "An app built and signed in the cloud",
      body: "The Expo React Native app builds and signs on Codemagic, so one push delivers to testers on Android and iPhone with no local Mac in the loop. It carries the website's tools, Sign in with Apple and push alerts on both platforms.",
    },
  ],
  tech: [
    "Next.js",
    "Fastify",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Redis",
    "Python",
    "Claude API",
    "Dify",
    "Ollama",
    "Expo React Native",
    "Codemagic",
    "Razorpay",
    "WhatsApp Business API",
    "nginx",
    "Cloudflare R2",
  ],
};
