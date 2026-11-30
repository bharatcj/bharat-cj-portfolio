export type Metric = {
  value: number;
  suffix: string;
  label: string;
  detail: string;
};

export const metrics: Metric[] = [
  {
    value: 8,
    suffix: "+",
    label: "Years of engineering",
    detail: "Full-stack, AI and Linux infrastructure since 2018",
  },
  {
    value: 20,
    suffix: "+",
    label: "Production systems",
    detail: "Web, mobile, AI and infrastructure, shipped and running",
  },
  {
    value: 10,
    suffix: "+",
    label: "AI surfaces shipped",
    detail: "Counsellors, document AI, call intelligence and chat",
  },
  {
    value: 24,
    suffix: "M+",
    label: "Records at scale",
    detail: "Bulk CRM operations engineered at Nablasol",
  },
  {
    value: 6600,
    suffix: "+",
    label: "Pages from live data",
    detail: "Programmatic SEO built on first-party datasets",
  },
  {
    value: 95,
    suffix: "%",
    label: "AI extraction accuracy",
    detail: "OCR and GPT-4 document pipelines",
  },
];
