import type { IconName } from "@/components/icons";

export const facts = [
  {
    label: "Currently",
    value: "Mobile & Backend Developer, Tradecare Africa"
  },
  {
    label: "Education",
    value: "BSc Information Technology, JKUAT"
  },
  {
    label: "Based",
    value: "Nairobi, Kenya\nUTC+3"
  },
  {
    label: "Working",
    value: "Remote,\nworldwide"
  }
];

export const roles = [
  {
    title: "Mobile & Backend Developer",
    company: "Tradecare Africa Limited",
    dates: "Feb 2026 – present",
    type: "Full-time, Nairobi",
    summary: "Building Farm Data Pod (FDP), an offline-first agricultural data management platform covering the full producer value chain.",
    points: [
      "Developing the FDP mobile app in Expo and TypeScript, from producer registration and field management through crop production, input distribution, scouting and seasonal planning.",
      "Architecting role-based dashboards and workflows for field agents, agronomists, supervisors and organisation admins.",
      "Implementing the offline-first data layer, so field agents keep recording with limited or no connectivity and sync when back online.",
      "Designing and maintaining the REST APIs behind registration, field surveys, input tracking, scouting reports and planning.",
      "Working with agronomists and product stakeholders to turn complex agricultural workflows into simple mobile screens."
    ],
    tools: [
      "Expo",
      "React Native",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
      "Offline-first sync",
      "RBAC"
    ]
  },
  {
    title: "Software Engineer",
    company: "Coseke Kenya Limited",
    dates: "May 2025 – Jan 2026",
    type: "Full-time, Nairobi",
    summary: "Architected legal and contract management systems for public institutions and enterprise clients.",
    points: [
      "Architected the SRC Legal Management System for civil and employment cases.",
      "Integrated a contract lifecycle module for annual supplier contracts, in line with Kenyan procurement regulations.",
      "Developed the TotalEnergies contract lifecycle system, with automated expiration alerts for petroleum contracts.",
      "Led backend optimisation with Redis caching and PostgreSQL indexing to speed up APIs and reduce server load.",
      "Contributed to the ICT Authority's EDRMS implementation.",
      "Established security protocols including JWT authentication and role-based access controls."
    ],
    tools: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "Material UI",
      "Docker"
    ]
  },
  {
    title: "Freelance Full-Stack Developer",
    company: "Self-employed",
    dates: "Jan 2023 – present",
    type: "Freelance, remote",
    summary: "Custom web and mobile applications across e-commerce, education and healthcare.",
    points: [
      "Built the USIU E-Counselling Platform with real-time appointment booking.",
      "Developed a blockchain-based e-voting system with biometric authentication and a full audit trail.",
      "Engineered e-commerce platforms with streamlined checkout flows.",
      "Improved load speeds and user experience with Next.js server rendering and performance work.",
      "Provided technical support to clients after delivery."
    ],
    tools: [
      "React",
      "Next.js",
      "React Native",
      "Node.js",
      "MongoDB",
      "PostgreSQL",
      "Blockchain",
      "Stripe",
      "M-Pesa"
    ]
  },
  {
    title: "IT Intern, Digital Systems & Database Management",
    company: "Office of the Registrar of Political Parties",
    dates: "Jan 2024 – Sep 2024",
    type: "Internship, Nairobi",
    summary: "Digitised political party records and made them searchable.",
    points: [
      "Led the digitisation of political party records, with database indexing for faster document search.",
      "Developed Python scripts for data validation and migration.",
      "Enhanced the Digital File Management System used by government staff.",
      "Implemented search with filters, pagination and autocomplete.",
      "Worked across teams to set data quality standards."
    ],
    tools: [
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "PostgreSQL",
      "OCR",
      "Pandas",
      "Elasticsearch"
    ]
  },
  {
    title: "IT Intern, Legal Information Systems",
    company: "Kenya Law",
    dates: "Sep 2023 – Jan 2024",
    type: "Internship, Nairobi",
    summary: "Optimised case law databases for legal professionals.",
    points: [
      "Added advanced search and indexing strategies to the case law databases.",
      "Developed document archiving with drag-and-drop filing.",
      "Ran system testing to find and resolve critical bugs.",
      "Implemented relevance ranking for search results.",
      "Created a document management dashboard with real-time progress tracking."
    ],
    tools: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Elasticsearch",
      "Jest",
      "Document Management APIs"
    ]
  }
];

export const services = [
  {
    title: "Full-stack engineering",
    detail: "End-to-end web platforms with React, Next.js, NestJS, and PostgreSQL. Typed from the database to the browser.",
    includes: [
      "React & Next.js",
      "Node.js & NestJS",
      "Database design"
    ]
  },
  {
    title: "Mobile, offline-first",
    detail: "React Native and Expo apps that keep working without signal, with local storage as the source of truth and background sync.",
    includes: [
      "React Native & Expo",
      "Local-first data",
      "Background sync"
    ]
  },
  {
    title: "Security & cloud",
    detail: "Hardened APIs, role-based access, and AWS infrastructure with automated delivery. Secure by design, not by afterthought.",
    includes: [
      "Security audits",
      "AWS & Docker",
      "CI/CD pipelines"
    ]
  }
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  detail: string;
  /** The PDF in `public`. */
  file?: string;
  /** The issuer's public record of it. */
  badge?: string;
};

/** Newest first. */
export const certificates: Certificate[] = [
  {
    title: "Ethical Hacker",
    issuer: "Cisco",
    date: "Jul 2025",
    detail: "Penetration testing, from scoping and scanning to exploitation and reporting.",
    file: "/certificates/Anderson-Mwangi-Ethical-Hacker.pdf",
    badge: "https://www.credly.com/badges/169912b1-f2e4-40db-bf2a-bb70cb18756e"
  },
  {
    title: "CyberOps Associate",
    issuer: "Cisco",
    date: "May 2025",
    detail: "Network monitoring, intrusion analysis and incident response.",
    file: "/certificates/Anderson-Mwangi-CyberOps-Associate.pdf",
    badge: "https://www.credly.com/badges/98f62c88-97e2-4fb8-9ae5-187b42d2bc26"
  },
  {
    title: "Endpoint Security",
    issuer: "Cisco",
    date: "Feb 2025",
    detail: "Threat mitigation, malware analysis and securing endpoints and networks.",
    file: "/certificates/Anderson-Mwangi-Endpoint-Security.pdf",
    badge: "https://www.credly.com/badges/add3c2c4-4320-4c4b-9cd5-a6e6cbae1c67"
  },
  {
    title: "Junior Cybersecurity Analyst Career Path",
    issuer: "Cisco",
    date: "Nov 2024",
    detail: "Security controls, vulnerability and risk assessment, and incident response planning.",
    file: "/certificates/Anderson-Mwangi-Junior-Cybersecurity-Analyst.pdf",
    badge: "https://www.credly.com/badges/d629fc11-75a1-47d1-b357-6cdf1c730095"
  },
  {
    title: "Big Data Engineer",
    issuer: "IBM",
    date: "May 2024",
    detail: "ETL, data warehousing and big data technologies.",
    file: "/certificates/Anderson-Mwangi-Big-Data-Engineer.pdf",
    badge: "https://www.credly.com/badges/29c9989b-f96c-4fea-b39a-f7792f327681"
  },
  {
    title: "Big Data Engineer: Explorer",
    issuer: "IBM",
    date: "May 2024",
    detail: "Big data concepts, tools and foundations.",
    file: "/certificates/Anderson-Mwangi-Big-Data-Engineer-Explorer.pdf",
    badge: "https://www.credly.com/badges/6e1e9f4f-bcfe-4aa2-90f5-1d0a7055296e"
  },
  {
    title: "Python for Data Science",
    issuer: "IBM",
    date: "2024",
    detail: "Analysis, visualisation and machine learning basics."
  }
];

/** Every certificate that has a file, in one PDF. */
export const allCertificates = "/certificates/Anderson-Mwangi-Certificates.pdf";

export const courses = [
  {
    title: "Cybersecurity Analyst Professional Certificate",
    issuer: "IBM, Coursera"
  },
  {
    title: "Backend Development Programme",
    issuer: "ALX Africa"
  }
];

export const strengths = [
  {
    name: "Problem solving",
    description: "An analytical approach to complex challenges, with creative and pragmatic solutions."
  },
  {
    name: "Collaboration",
    description: "Clear communication and cooperation across product, design, and engineering."
  },
  {
    name: "Communication",
    description: "Technical concepts explained plainly for every stakeholder in the room."
  },
  {
    name: "Leadership",
    description: "Guiding teams towards delivery with ownership and calm under pressure."
  },
  {
    name: "Adaptability",
    description: "Fast learning and flexibility across stacks, domains, and team sizes."
  },
  {
    name: "Critical thinking",
    description: "Decisions grounded in data, trade-offs, and long-term maintainability."
  }
];

export const hobbies: { icon: IconName; title: string; often: string; detail: string }[] = [
  {
    icon: "dumbbell",
    title: "Strength training",
    often: "4x per week",
    detail: "A push, pull, legs split. The bedrock for discipline."
  },
  {
    icon: "book-2",
    title: "Reading & philosophy",
    often: "Daily",
    detail: "Atomic Habits, The Psychology of Money, Deep Work."
  },
  {
    icon: "music-note-2",
    title: "Music",
    often: "Constant",
    detail: "Kendrick Lamar, Nas, Outkast, Lauryn Hill, and reggae."
  }
];

export const skillGroups: { title: string; subtitle: string; skills: { name: string; icon: IconName }[] }[] = [
  {
    title: "Frontend",
    subtitle: "Interfaces, design systems, and typed UI",
    skills: [
      {
        name: "React",
        icon: "react"
      },
      {
        name: "Next.js",
        icon: "nextdotjs"
      },
      {
        name: "Vue",
        icon: "vuedotjs"
      },
      {
        name: "TypeScript",
        icon: "typescript"
      },
      {
        name: "Tailwind CSS",
        icon: "tailwindcss"
      }
    ]
  },
  {
    title: "Backend",
    subtitle: "APIs, services, and application logic",
    skills: [
      {
        name: "Node.js",
        icon: "nodedotjs"
      },
      {
        name: "Express",
        icon: "express"
      },
      {
        name: "NestJS",
        icon: "nestjs"
      },
      {
        name: "Python",
        icon: "python"
      },
      {
        name: "FastAPI",
        icon: "fastapi"
      },
      {
        name: "Django",
        icon: "django"
      },
      {
        name: "Go",
        icon: "go"
      },
      {
        name: "Rust",
        icon: "rust"
      }
    ]
  },
  {
    title: "Mobile",
    subtitle: "Offline-first apps for the field",
    skills: [
      {
        name: "React Native",
        icon: "react"
      },
      {
        name: "Expo",
        icon: "expo"
      }
    ]
  },
  {
    title: "Data",
    subtitle: "Persistence, search, and data access",
    skills: [
      {
        name: "PostgreSQL",
        icon: "postgresql"
      },
      {
        name: "MongoDB",
        icon: "mongodb"
      },
      {
        name: "MySQL",
        icon: "mysql"
      },
      {
        name: "Redis",
        icon: "redis"
      },
      {
        name: "Prisma",
        icon: "prisma"
      },
      {
        name: "Elasticsearch",
        icon: "elasticsearch"
      }
    ]
  },
  {
    title: "Security",
    subtitle: "Defensive practice, assessment, and secure design",
    skills: [
      {
        name: "Security protocols",
        icon: "shield-check"
      },
      {
        name: "Threat analysis",
        icon: "eye-scan"
      },
      {
        name: "Encryption",
        icon: "key"
      },
      {
        name: "Network security",
        icon: "server-path"
      },
      {
        name: "Penetration testing",
        icon: "bug"
      }
    ]
  },
  {
    title: "Cloud & DevOps",
    subtitle: "Infrastructure, containers, and delivery",
    skills: [
      {
        name: "AWS",
        icon: "amazonwebservices"
      },
      {
        name: "Docker",
        icon: "docker"
      },
      {
        name: "Kubernetes",
        icon: "kubernetes"
      },
      {
        name: "Terraform",
        icon: "terraform"
      },
      {
        name: "Git",
        icon: "git"
      }
    ]
  }
];
