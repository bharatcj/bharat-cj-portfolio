export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  type: "Full-time" | "Internship";
  accent: "emerald" | "teal" | "green";
  current?: boolean;
};

export const experience: Experience[] = [
  {
    company: "NEET.info",
    role: "Co-Founder & Engineer",
    period: "Aug 2026 - Present",
    location: "India · Remote",
    type: "Full-time",
    accent: "emerald",
    current: true,
  },
  {
    company: "PartyWitty",
    role: "Team Lead",
    period: "Mar 2026 - Jun 2026",
    location: "India",
    type: "Full-time",
    accent: "teal",
  },
  {
    company: "Nablasol",
    role: "Software Developer (AI / Full-Stack)",
    period: "Feb 2022 - Feb 2026",
    location: "New Delhi, India",
    type: "Full-time",
    accent: "green",
  },
  {
    company: "Quantum Leap",
    role: "Full Stack Developer",
    period: "Jun 2018 - Feb 2022",
    location: "Bengaluru, India",
    type: "Full-time",
    accent: "emerald",
  },
];
