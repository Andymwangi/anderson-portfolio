export const site = {
  name: "Anderson Mwangi",
  url: "https://andymwangi.dev",
  role: "Full-stack, mobile, security, cloud",
  email: "mitamboandy@gmail.com",
  github: "https://github.com/Andymwangi",
  githubUser: "Andymwangi",
  cv: "/Anderson-Mwangi-Resume.pdf",
};

export const profiles = [
  { href: site.github, label: "GitHub", icon: "github", size: 20 },
  { href: "https://linkedin.com/in/anderson-mwangi", label: "LinkedIn", icon: "linkedin", size: 20 },
  { href: "https://x.com/andymwangii", label: "X", icon: "x", size: 16 },
  { href: `mailto:${site.email}`, label: "Email", icon: "letter", size: 20 },
] as const;

export const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "stack", label: "Stack" },
  { id: "education", label: "Education" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** Every section in its usual order, beginning with the given one and coming round to the ones before it. */
export function sectionsFrom(first: SectionId): SectionId[] {
  const ids = sections.map(({ id }) => id);
  const start = ids.indexOf(first);
  return [...ids.slice(start), ...ids.slice(0, start)];
}
