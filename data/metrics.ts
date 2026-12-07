export type Metric = {
  value: number;
  suffix: string;
  label: string;
  detail: string;
};

export const headlineMetrics: Metric[] = [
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
    value: 24,
    suffix: "M+",
    label: "Records at scale",
    detail: "Bulk CRM operations engineered across 24M records",
  },
  {
    value: 10,
    suffix: "+",
    label: "AI surfaces shipped",
    detail: "Counsellors, news summaries, document AI, call intelligence and chat",
  },
];
