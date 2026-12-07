import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const description =
  "Team Lead, Full-Stack & AI Engineering, and co-founder of NEET.info. 8+ years across Python, PHP, React, Node and Flutter: AI counselling and news platforms, hiring and booking systems, payments, programmatic SEO and secure infrastructure.";

export const viewport: Viewport = {
  themeColor: "#050807",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://bharatcj.tech"),
  title: "Bharat CJ | Team Lead · Full-Stack & AI Engineering",
  description,
  keywords: [
    "Bharat CJ",
    "Bharat Chejay",
    "Team Lead",
    "Full Stack Developer",
    "AI Engineer",
    "Python",
    "PHP",
    "React",
    "Next.js",
    "Flutter",
    "Fastify",
    "PostgreSQL",
    "Claude API",
    "React Native",
    "Technical SEO",
    "Programmatic SEO",
    "NEET.info",
    "NEET.today",
    "SlotItUp",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bharat CJ | Team Lead · Full-Stack & AI Engineering",
    description:
      "8+ years building platforms: AI products, payments, data pipelines, secure infrastructure, and teams that ship.",
    type: "website",
    url: "https://bharatcj.tech",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bharat CJ | Team Lead · Full-Stack & AI Engineering",
    description:
      "8+ years building platforms: AI products, payments, data pipelines, secure infrastructure, and teams that ship.",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Bharat CJ",
  alternateName: "Bharat Chejay J",
  url: "https://bharatcj.tech",
  jobTitle: "Team Lead, Full-Stack & AI Engineering",
  email: "mailto:bharatchijay@gmail.com",
  sameAs: ["https://github.com/bharatcj", "https://www.linkedin.com/in/bharat-cj/"],
  knowsAbout: [
    "Full-Stack Development",
    "AI Engineering",
    "Payment Systems",
    "Technical SEO",
    "Linux Infrastructure",
    "Team Leadership",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
