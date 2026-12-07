export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  current?: boolean;
};

export const experience: Experience[] = [
  {
    company: "NEET.info",
    role: "Co-Founder & Engineer",
    period: "Aug 2026 - Present",
    location: "India · Remote",
    summary: "AI counselling platform for NEET UG, NEET PG and INI-CET, with NEET.today in the same family.",
    current: true,
    highlights: [
      "Sole engineer across the Next.js site, Fastify API, admin console and Expo app: three isolated exam tracks with 20 UG and 17 PG tools, plus an INI-CET track built only from AIIMS's own documents.",
      "Claude counsellor grounded in our own records and official-site search, with a second model checking every line and an hourly canary proving the check works; replies cut from up to 36 seconds to between 2 and 6, on the web and on WhatsApp.",
      "2,800+ official notices from 63 authorities read every hour with OCR, MCC's sideways-printed allotment PDFs parsed at a 99% read rate, and state PG data across 27 states and union territories, every figure linked to its source.",
      "Razorpay plans that open only after server-side verification, a 61-check security audit on every deploy, zero-downtime releases with one-command rollback and 6,600+ pages generated from live data.",
      "Alongside it, engineered NEET.today, the Hirrx hiring platform and the PaschimBanga.io news desk, each checked on the live site after every release.",
    ],
  },
  {
    company: "PartyWitty",
    role: "Team Lead",
    period: "Mar 2026 - Jun 2026",
    location: "India",
    summary: "Party and venue booking platform: React web, Flutter customer and partner apps, PHP and Node backends.",
    highlights: [
      "Led PHP, React, Node and Flutter developers across 4 product boards, authoring 48% of all engineering commits and 87% of the CodeIgniter 4 backend while reviewing and merging every team change.",
      "Unified Razorpay, Paytm, Easebuzz and Stripe behind one checkout-verify flow, made payout settlement atomic and built a co-funding wallet shared across Node and PHP.",
      "Shipped 5 AI surfaces: call transcription and summaries with AssemblyAI and self-hosted Ollama, a WhatsApp AI bot, web AI chat, review moderation and resume screening.",
      "Ran the production Linux fleet end to end: Apache, automated SSL, a Pritunl VPN, iptables firewalling, a 46-point hardening overhaul and an AES-256-GCM backup platform.",
    ],
  },
  {
    company: "Nablasol",
    role: "Software Developer (AI / Full-Stack)",
    period: "Feb 2022 - Feb 2026",
    location: "New Delhi, India",
    summary: "AI document intelligence and CRM automation for US clients.",
    highlights: [
      "OCR plus GPT-4 and Whisper pipelines for PDF and audio at 95% extraction accuracy, with OpenCV selfie-ID verification.",
      "SugarCRM logic hooks and Apache Airflow DAGs; WhatsApp, Facebook and TikTok integrations processing 100K+ monthly events at 99.9% uptime.",
      "Elasticsearch search across 10K+ documents, a 1.5M+ record migration with zero loss, and async helpers that enabled bulk operations across 24M records.",
    ],
  },
  {
    company: "Quantum Leap",
    role: "Full Stack Developer",
    period: "Jun 2018 - Dec 2021",
    location: "Bengaluru, India",
    summary: "Enterprise web platforms.",
    highlights: [
      "Led end-to-end development of the ISO management system for TATA Consumer Products, adopted across 20 plants and offices on annual contracts.",
      "Built audit tooling and a voice-command interface, and delivered full-lifecycle web applications in PHP, Laravel, JavaScript and SQL.",
    ],
  },
];
