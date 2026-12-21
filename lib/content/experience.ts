export type RoleKind = "full-time" | "freelance" | "internship";

/** A calendar month, with January as 1. */
export type Month = { year: number; month: number };

export type Role = {
  company: string;
  title: string;
  work: string;
  kind: RoleKind;
  from: Month;
  /** Left out for current roles. */
  to?: Month;
};

export const roles: Role[] = [
  {
    company: "Tradecare Africa",
    title: "Mobile and backend developer",
    work: "Farm Data Pod, an offline-first app for field agents",
    kind: "full-time",
    from: { year: 2026, month: 2 },
  },
  {
    company: "Coseke Kenya",
    title: "Software engineer",
    work: "Legal and contract systems for large bodies",
    kind: "full-time",
    from: { year: 2025, month: 5 },
    to: { year: 2026, month: 1 },
  },
  {
    company: "Freelance",
    title: "Full-stack developer",
    work: "Web and mobile apps for client businesses",
    kind: "freelance",
    from: { year: 2023, month: 1 },
  },
  {
    company: "Registrar of Political Parties",
    title: "IT intern",
    work: "Digitised party records and document search",
    kind: "internship",
    from: { year: 2024, month: 1 },
    to: { year: 2024, month: 9 },
  },
  {
    company: "Kenya Law",
    title: "IT intern",
    work: "Case law databases and document archiving",
    kind: "internship",
    from: { year: 2023, month: 9 },
    to: { year: 2024, month: 1 },
  },
];

export const background = [
  {
    title: "Degree",
    detail: "BSc Information Technology, JKUAT, 2021–2025. Second Class Honours, Upper Division.",
  },
  {
    title: "Certificates",
    detail:
      "Cisco Junior Cybersecurity and Endpoint Security. IBM Data Engineering and Python for Data Science.",
  },
  {
    title: "Daily tools",
    detail: "TypeScript, NestJS, Next.js, React Native, PostgreSQL, Prisma, Docker.",
  },
];
