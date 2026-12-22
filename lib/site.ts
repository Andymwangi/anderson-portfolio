export const site = {
  name: "Anderson Mwangi",
  url: "https://anderson-mwangi-andymwangis-projects.vercel.app",
  role: "Full-stack, mobile, security, cloud",
  email: "mitamboandy@gmail.com",
  github: "https://github.com/Andymwangi",
  githubUser: "Andymwangi",
  cv: encodeURI("/Anderson Mwangi Junior Full stack  Resume (1).pdf"),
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
];
