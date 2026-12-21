export type Impact = { figure: string; label: string };
export type Titled = { title: string; detail: string };
export type Screenshot = { src: string; alt: string; caption: string };

export type Project = {
  slug: string;
  name: string;
  /** One line for the work list. */
  tagline: string;
  /** Two sentences at most, for the work panel. */
  summary: string;
  /** Opening line of the case study. */
  opening: string;
  client: string;
  status: "Live" | "In development";
  builtWith: string[];
  url?: string;
  /** Only for live systems. Products in development have nothing to measure yet. */
  impact?: Impact[];
  screenshot: Omit<Screenshot, "caption">;
  moreScreenshots?: Screenshot[];
  problem: { lead: string; detail: string };
  flow: { title: string; note: string; steps: Titled[] };
  decisions: Titled[];
};

export const projects: Project[] = [
  {
    slug: "src-legal",
    name: "SRC Legal",
    tagline: "Case and contract management",
    summary:
      "Case files, hearings and contracts for the Commission’s legal team, moved from paper and spreadsheets into one system.",
    opening: "One system for every case and contract at the Salaries and Remuneration Commission of Kenya.",
    client: "Salaries and Remuneration Commission",
    status: "Live",
    builtWith: ["Next.js", "PostgreSQL", "Prisma", "Docker"],
    impact: [
      { figure: "200+", label: "legal officers" },
      { figure: "5,000+", label: "cases managed" },
      { figure: "70%", label: "less processing time" },
    ],
    screenshot: {
      src: "/src-legal.png",
      alt: "SRC Kenya Legal and Contract Management System landing page, with Access System and Create Account buttons over a photo of the scales of justice.",
    },
    problem: {
      lead: "Nobody could say where a case stood without asking around.",
      detail:
        "The legal department ran on paper files and separate spreadsheets. Milestones were hard to enforce, contract renewals were missed, and work was repeated because there was no single record to check.",
    },
    flow: {
      title: "A contract, from draft to renewal",
      note: "Each stage records who acted and when, so the history is there at audit time.",
      steps: [
        { title: "Drafted", detail: "Written in the system" },
        { title: "Reviewed", detail: "Internal approval" },
        { title: "Negotiated", detail: "Changes recorded" },
        { title: "Signed", detail: "Digital signature" },
        { title: "Tracked", detail: "Obligations and renewal" },
      ],
    },
    decisions: [
      {
        title: "Two modules, one platform",
        detail: "Cases and contracts have different lifecycles but share the same people, parties and access rules.",
      },
      {
        title: "Follow the case past judgement",
        detail: "Appeals and post-litigation work stay on the same timeline as the filing and hearings.",
      },
      {
        title: "Show each person only their work",
        detail: "Role-based access limits both the records and the actions to what an officer is cleared for.",
      },
    ],
  },
  {
    slug: "totalenergies-clm",
    name: "TotalEnergies CLM",
    tagline: "Contract lifecycle management",
    summary: "Scanned paper contracts become searchable records that warn the right people before a deadline passes.",
    opening: "Turning a backlog of scanned contracts into records that announce their own deadlines.",
    client: "TotalEnergies Kenya",
    status: "Live",
    builtWith: ["Next.js", "PostgreSQL", "Prisma", "Docker"],
    impact: [
      { figure: "KES 500M+", label: "in contracts managed" },
      { figure: "45%", label: "less manual workload" },
    ],
    screenshot: {
      src: "/total-clm.png",
      alt: "TotalEnergies Contract Management landing page, with Request Access and Employee Sign In buttons beside a contract illustration.",
    },
    problem: {
      lead: "A scanned contract cannot tell anyone it is about to expire.",
      detail:
        "Most of the portfolio existed as PDFs and physical documents. Expiry dates and renewal windows could not be tracked at scale, and there was no single view of what the company had committed to.",
    },
    flow: {
      title: "From scan to reminder",
      note: "Existing paper goes through the same path as new contracts.",
      steps: [
        { title: "Scanned", detail: "Existing hard copies" },
        { title: "Read", detail: "Text extracted by OCR" },
        { title: "Sorted", detail: "By type and party" },
        { title: "Dated", detail: "Expiry and obligations" },
        { title: "Flagged", detail: "Alerts before deadlines" },
      ],
    },
    decisions: [
      {
        title: "Bring the backlog in first",
        detail: "Reminders only help if old contracts are covered too, so reading scans was part of the core system.",
      },
      {
        title: "Sort with rules people can read",
        detail: "Contracts are categorised by explicit rules, so a wrong category can be explained and corrected.",
      },
      {
        title: "Renewal needs a decision",
        detail: "The system surfaces each renewal to its owner, so a contract does not lapse because nobody looked.",
      },
    ],
  },
  {
    slug: "wakili360",
    name: "Wakili360",
    tagline: "Practice suite for Kenyan law firms",
    summary:
      "One matter file holds the hearings, documents, trust money and invoices. Advocates can use it inside court buildings with no signal.",
    opening: "A practice suite built around the law as it is practised in Kenya, not localised after the fact.",
    client: "Vortex Digital Labs, own product",
    status: "In development",
    builtWith: ["Next.js", "React Native", "PostgreSQL", "Prisma"],
    url: "https://wakili360.vercel.app",
    screenshot: {
      src: "/wakili360-1.png",
      alt: "Wakili360 home page reading “Run your entire practice from one calm, well-ordered set of chambers”, beside a matter file where the assistant flags a date mismatch and cites its two sources.",
    },
    moreScreenshots: [
      {
        src: "/wakili360-2.png",
        alt: "Court diary section titled “Never miss a court date”, showing a Court of Appeal ruling and the nearest limitation date at 214 days.",
        caption: "Court diary with the nearest limitation date",
      },
      {
        src: "/wakili360-3.png",
        alt: "Matters and litigation page listing three open matters by date and court.",
        caption: "Matters across courts, in one list",
      },
    ],
    problem: {
      lead: "A missed limitation date ends a claim outright. In most firms, that date lives in a paper diary.",
      detail:
        "Imported practice software assumes other countries’ limitation rules and tax systems, and no mobile money. Firms fill the gap with spreadsheets, including for client trust accounts, where the advocate is personally liable for an overdraw.",
    },
    flow: {
      title: "One traceable line, from work to ledger",
      note: "Every step writes back to the same matter, so any shilling can be followed in either direction.",
      steps: [
        { title: "Work recorded", detail: "Five ways to capture time" },
        { title: "Invoice drafted", detail: "From the matter" },
        { title: "eTIMS issued", detail: "Fiscal invoice via KRA" },
        { title: "M-Pesa received", detail: "Matched to invoice" },
        { title: "Ledger reconciled", detail: "Double entry" },
      ],
    },
    decisions: [
      {
        title: "Block overdraws in the ledger, not the screen",
        detail:
          "The trust account check runs where entries are posted. No button, import or API route can get around it.",
      },
      {
        title: "Compute deadlines instead of storing them",
        detail:
          "Limitation is modelled across six statutory bases, so the diary works out the date from the facts of the matter.",
      },
      {
        title: "No source, no answer",
        detail: "The assistant reads only documents already in the matter and cites the ones it used.",
      },
      {
        title: "Treat offline as normal",
        detail: "The phone’s local store is the source of truth. Changes queue and replay when signal returns.",
      },
    ],
  },
  {
    slug: "farmcred",
    name: "FarmCred",
    tagline: "Credit scoring from farm records",
    summary:
      "Farm records, sensor readings and crop photos become a credit score that both the lender and the farmer can read.",
    opening: "Credit that starts with the farm, not the paperwork.",
    client: "Vortex Digital Labs, own product",
    status: "In development",
    builtWith: ["Next.js", "PostgreSQL", "Python"],
    url: "https://farmcred.vercel.app",
    screenshot: {
      src: "/farmcred-1.png",
      alt: "FarmCred home page over a wheat field at golden hour, reading “Credit that starts with the farm, not the paperwork.”",
    },
    moreScreenshots: [
      {
        src: "/farmcred-2.png",
        alt: "Section listing the four kinds of evidence behind a score: farm records, sensor readings, field imagery, and yield and risk models.",
        caption: "The four kinds of evidence behind a score",
      },
      {
        src: "/farmcred-3.png",
        alt: "Features page describing how records, sensors and imagery feed a score, and the score feeds a lending workflow.",
        caption: "How the evidence reaches a lender",
      },
    ],
    problem: {
      lead: "A good farm can still look like a bad loan.",
      detail:
        "Many smallholders have reliable harvests but no land title, financial statements or transaction history. Lenders have nothing to assess. When loans do happen, monthly repayments ignore when the crop actually pays.",
    },
    flow: {
      title: "How a season becomes a score",
      note: "The score is refreshed each season, so it follows the farm and not one moment in its history.",
      steps: [
        { title: "Records", detail: "Crops, costs, harvests" },
        { title: "Sensors", detail: "Soil, heat and rain" },
        { title: "Photos", detail: "Crop cover and health" },
        { title: "Models", detail: "Expected yield and risk" },
        { title: "Score", detail: "With its reasons" },
      ],
    },
    decisions: [
      {
        title: "Observe, don’t ask for paperwork",
        detail: "Evidence builds up over a season from sources that can be checked against each other.",
      },
      {
        title: "Show the reasons to both sides",
        detail: "The farmer sees the same assessment as the lender, and a credit committee can defend it.",
      },
      {
        title: "Repay at harvest",
        detail: "Instalments follow the crop calendar, so they fall due when the farm has money.",
      },
    ],
  },
  {
    slug: "utulivu",
    name: "Utulivu",
    tagline: "Mental health support that runs on 2G",
    summary:
      "An AI companion and licensed therapists, in English and Swahili. Core check-ins are designed to work over USSD on basic phones.",
    opening: "Mental health support designed for the phones and networks people in Kenya really use.",
    client: "Vortex Digital Labs, own product",
    status: "In development",
    builtWith: ["Next.js", "React Native", "PostgreSQL", "Prisma"],
    url: "https://utulivu-app.vercel.app",
    screenshot: {
      src: "/utulivu-1.png",
      alt: "Utulivu home page reading “You deserve to feel better. Peace begins here.”, with Crisis Support pinned in the navigation.",
    },
    moreScreenshots: [
      {
        src: "/utulivu-2.png",
        alt: "Features overview titled “Everything You Need for Mental Wellness”, covering AI, therapy, community and growth.",
        caption: "Companion, therapy, community and growth",
      },
      {
        src: "/utulivu-3.png",
        alt: "AI companion section describing an assistant grounded in CBT and mindfulness.",
        caption: "The AI companion, grounded in CBT",
      },
    ],
    problem: {
      lead: "Therapy is out of reach for many people long before quality is the question.",
      detail:
        "It is expensive, concentrated in a few cities and still carries stigma. Global apps charge in dollars by card, speak only English and assume a fast connection.",
    },
    flow: {
      title: "From sign-up to support",
      note: "Onboarding is short on purpose, because a hesitant person will not finish a long one.",
      steps: [
        { title: "Account", detail: "Under two minutes" },
        { title: "Assessment", detail: "A wellness check" },
        { title: "Plan", detail: "Made for the person" },
        { title: "Companion", detail: "Between sessions" },
        { title: "Therapist", detail: "Video, audio or chat" },
      ],
    },
    decisions: [
      {
        title: "A bridge, not a therapist",
        detail:
          "The companion supports people between sessions. When it detects signs of risk, it hands over to a human.",
      },
      {
        title: "Design for the weakest phone",
        detail: "The app targets 2G and 3G, with a USSD route for handsets that cannot run apps.",
      },
      {
        title: "Price it in shillings",
        detail: "Billing runs on M-Pesa and Airtel Money, so nobody needs a bank card.",
      },
    ],
  },
  {
    slug: "icta-edrms",
    name: "ICTA EDRMS",
    tagline: "Contract and asset modules",
    summary: "Two modules I added to the ICT Authority’s records system: one for contracts, one for physical assets.",
    opening: "Contract and asset modules for the ICT Authority’s records management system.",
    client: "ICT Authority, Kenya",
    status: "Live",
    builtWith: ["Next.js", "PostgreSQL", "Prisma", "Docker"],
    impact: [{ figure: "55%", label: "faster document retrieval" }],
    screenshot: {
      src: "/icta-edrms.png",
      alt: "ICT Authority EDRMS sign-in screen with email, password and biometric login options.",
    },
    problem: {
      lead: "The Authority’s contracts and equipment were tracked outside its own records system.",
      detail:
        "Contracts sat in separate spreadsheets and asset records did not agree with each other, which made audits harder than they needed to be.",
    },
    flow: {
      title: "The life of an asset",
      note: "Every item keeps one record from purchase to disposal.",
      steps: [
        { title: "Procured", detail: "Added to the register" },
        { title: "Tagged", detail: "QR code or barcode" },
        { title: "Assigned", detail: "To staff and location" },
        { title: "Maintained", detail: "Scheduled and logged" },
        { title: "Disposed", detail: "Closed with its history" },
      ],
    },
    decisions: [
      {
        title: "Build inside the existing system",
        detail: "Contracts use the document structure staff already know, including its version control.",
      },
      {
        title: "Approve in stages",
        detail: "Contracts move through a multi-stage approval, with expiry alerts once they are signed.",
      },
      {
        title: "Tag the physical thing",
        detail: "QR codes and barcodes tie each record to the item on the desk, so a check can start from either side.",
      },
    ],
  },
];

export const alsoBuilt = [
  "USIU E-Counselling",
  "Jitume Omoka",
  "ContractIQ",
  "RegisVault",
  "BookWise",
  "HotelBook Kenya",
  "Learn Hub",
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** The project after this one, wrapping back to the first. */
export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
