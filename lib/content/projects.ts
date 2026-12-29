import type { StaticImageData } from "next/image";
import fdpCover from "@/public/projects/fdp-cover.jpg";
import kanisaPhones from "@/public/projects/kanisa-phones.jpg";
import kanisaCover from "@/public/projects/kanisa-cover.jpg";
import fdpFarmerScreen from "@/public/projects/screens/fdp-farmer-home.jpg";
import fdpScoutingScreen from "@/public/projects/screens/fdp-scouting.jpg";
import fdpHubScreen from "@/public/projects/screens/fdp-hub.jpg";
import fdpTasksScreen from "@/public/projects/screens/fdp-tasks.jpg";
import fdpOfflineScreen from "@/public/projects/screens/fdp-offline.jpg";
import fdpFarmersScreen from "@/public/projects/screens/fdp-farmers.jpg";
import fdpSyncScreen from "@/public/projects/screens/fdp-sync.jpg";
import fdpMyFarmScreen from "@/public/projects/screens/fdp-my-farm.jpg";
import fdpApprovalsScreen from "@/public/projects/screens/fdp-approvals.jpg";
import wakiliMatterScreen from "@/public/projects/screens/wakili-matter.jpg";
import wakiliDocumentsScreen from "@/public/projects/screens/wakili-documents.jpg";
import wakiliReviewScreen from "@/public/projects/screens/wakili-review.jpg";
import wakiliNewMatterScreen from "@/public/projects/screens/wakili-new-matter.jpg";
import wakiliCaseFileScreen from "@/public/projects/screens/wakili-case-file.jpg";
import wakiliAffidavitScreen from "@/public/projects/screens/wakili-affidavit.jpg";
import wakiliEngagementScreen from "@/public/projects/screens/wakili-engagement.jpg";
import kanisaHomeScreen from "@/public/projects/screens/kanisa-home.jpg";
import kanisaHomePhoneScreen from "@/public/projects/screens/kanisa-home-phone.jpg";
import kanisaMembersPhoneScreen from "@/public/projects/screens/kanisa-members-phone.jpg";
import kanisaBaptismsPhoneScreen from "@/public/projects/screens/kanisa-baptisms-phone.jpg";
import kanisaMembersScreen from "@/public/projects/screens/kanisa-members.jpg";
import kanisaMyHouseholdScreen from "@/public/projects/screens/kanisa-my-household.jpg";
import kanisaBaptismsScreen from "@/public/projects/screens/kanisa-baptisms.jpg";
import srcHomeScreen from "@/public/projects/screens/src-home.jpg";
import farmcredHomeScreen from "@/public/projects/screens/farmcred-home.jpg";
import farmcredHomePhoneScreen from "@/public/projects/screens/farmcred-home-phone.jpg";
import farmcredSignUpScreen from "@/public/projects/screens/farmcred-sign-up.jpg";
import farmcredFeaturesScreen from "@/public/projects/screens/farmcred-features.jpg";
import farmcredPricingScreen from "@/public/projects/screens/farmcred-pricing.jpg";
import farmcredHowScreen from "@/public/projects/screens/farmcred-how.jpg";
import clmHomeScreen from "@/public/projects/screens/clm-home.jpg";
import clmSignInPhoneScreen from "@/public/projects/screens/clm-sign-in-phone.jpg";
import clmSignUpScreen from "@/public/projects/screens/clm-sign-up.jpg";
import clmTeamScreen from "@/public/projects/screens/clm-team.jpg";
import clmSignInScreen from "@/public/projects/screens/clm-sign-in.jpg";
import utulivuHomeScreen from "@/public/projects/screens/utulivu-home.jpg";
import utulivuHomePhoneScreen from "@/public/projects/screens/utulivu-home-phone.jpg";
import utulivuCrisisScreen from "@/public/projects/screens/utulivu-crisis.jpg";
import utulivuFeaturesScreen from "@/public/projects/screens/utulivu-features.jpg";
import utulivuPricingPhoneScreen from "@/public/projects/screens/utulivu-pricing-phone.jpg";
import utulivuPricingScreen from "@/public/projects/screens/utulivu-pricing.jpg";
import usiuHomeScreen from "@/public/projects/screens/usiu-home.jpg";
import jitumeHomeScreen from "@/public/projects/screens/jitume-home.jpg";
import jitumeHomePhoneScreen from "@/public/projects/screens/jitume-home-phone.jpg";
import jitumeHowPhoneScreen from "@/public/projects/screens/jitume-how-phone.jpg";
import jitumeHowScreen from "@/public/projects/screens/jitume-how.jpg";
import jitumeBriefScreen from "@/public/projects/screens/jitume-brief.jpg";
import ictaSignInScreen from "@/public/projects/screens/icta-sign-in.jpg";
import ictaSignInPhoneScreen from "@/public/projects/screens/icta-sign-in-phone.jpg";
import regisvaultDashboardScreen from "@/public/projects/screens/regisvault-dashboard.jpg";
import regisvaultDashboardPhoneScreen from "@/public/projects/screens/regisvault-dashboard-phone.jpg";
import regisvaultWelcomePhoneScreen from "@/public/projects/screens/regisvault-welcome-phone.jpg";
import regisvaultWelcomeScreen from "@/public/projects/screens/regisvault-welcome.jpg";
import regisvaultSignInScreen from "@/public/projects/screens/regisvault-sign-in.jpg";
import wakili3601 from "@/public/wakili360-1.png";

export type Shot = {
  image: StaticImageData;
  /** Describes what the screenshot shows, for screen readers. */
  alt: string;
};

/** Screens shown on 3D devices. The first one starts at the front. */
export type Scene = {
  background: string;
  devices: { kind: "phone" | "laptop"; image: StaticImageData; alt: string; caption: string }[];
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: "Live" | "In development" | "Completed";
  client?: string;
  /** Set instead of `client` for my own products. */
  owner?: string;
  category: string;
  /** Artwork for the two lead tiles on the home page. */
  cover?: StaticImageData;
  /** Used for smaller tiles and link previews. */
  shot: Shot;
  /** 3D sets for the opened project: one at the top and, where there are enough screens, one lower down. */
  scenes: [Scene, Scene?];
  overview: string;
  challenge: string;
  /** What I did myself. */
  role?: string;
  solution: string;
  /** The choices that shaped it, and why. */
  decisions?: { title: string; text: string }[];
  /** Where it stands today. */
  now?: string;
  features: string[];
  tech: string[];
  url?: string;
};

/** In display order. The first two are the lead tiles. */
export const projects: Project[] = [
  {
    slug: "farm-data-pod",
    name: "Farm Data Pod (FDP)",
    tagline: "Offline-first farm data platform for field teams, farmers and hubs",
    status: "In development",
    client: "Tradecare Africa",
    category: "Mobile and web platform",
    cover: fdpCover,
    shot: { image: fdpCover, alt: "Four Farm Data Pod phone screens showing the offline home, sync, farmers list and farmer app." },
    scenes: [
      {
        background: "linear-gradient(150deg, #0f5c38, #0b4028)",
        devices: [
          { kind: "phone", image: fdpFarmerScreen, alt: "The farmer's home screen, with the next job on the farm and this week's tasks.", caption: "Farmer home" },
          { kind: "phone", image: fdpScoutingScreen, alt: "The scouting screen, with open pest alerts and passes due.", caption: "Pest scouting" },
          { kind: "phone", image: fdpHubScreen, alt: "The hub coordinator's home screen while offline, with decisions waiting.", caption: "Hub coordinator, offline" },
          { kind: "phone", image: fdpTasksScreen, alt: "The field officer's task list, with visits and plan activities.", caption: "Field tasks" },
        ],
      },
      {
        background: "linear-gradient(150deg, #0f5c38, #0b4028)",
        devices: [
          { kind: "phone", image: fdpOfflineScreen, alt: "The field officer's home screen while offline, with work saved on the phone.", caption: "Field officer, offline" },
          { kind: "phone", image: fdpSyncScreen, alt: "The sync screen, with changes waiting to upload and one that failed.", caption: "Sync" },
          { kind: "phone", image: fdpFarmersScreen, alt: "The farmers list, with new registrations not yet synced.", caption: "Farmers list" },
          { kind: "phone", image: fdpMyFarmScreen, alt: "The farmer's own fields, orders and payments.", caption: "My farm" },
          { kind: "phone", image: fdpApprovalsScreen, alt: "Approvals waiting for the hub coordinator.", caption: "Approvals" },
        ],
      },
    ],
    overview: "Farm Data Pod follows a crop from the farmer who grows it to the hub that buys it. It covers registering farmers, mapping their fields, planning the season, scouting for pests, farm inputs and approvals. Field officers, farmers and hub staff each open the same mobile app and find a version made for their day.",
    challenge: "Picture a field officer at the end of a farm road, with a farmer waiting and no bars on the phone. If the app needs the internet, the visit goes back onto paper and someone types it up later, or never does. If the app saves the visit and then loses it, that officer will not trust it a second time. And if one record out of forty is wrong, the other thirty-nine should not be stuck behind it. Offline was not a feature to add at the end. It was the whole job.",
    role: "I build the mobile app and the staff web app, and contribute to the Django API, which my teammates lead.",
    solution: "I turned the usual design around: the phone is where the work lives, and the server catches up. Every screen reads from a database on the device. Every change is written there first, joins a queue and uploads by itself when the signal returns. An officer can work a full day without once thinking about the network.",
    decisions: [
      {
        title: "Losing signal is not an error",
        text: "A dropped connection and a wrong record look alike to most apps, but they need opposite treatment. Here, connection failures wait and try again for as long as it takes, so a long outage never uses up someone's work. A record the server refuses stops at once and shows the reason, so the person can fix or discard it while the rest carry on.",
      },
      {
        title: "A farmer before their field",
        text: "Offline, an officer can register a farmer, map a field and log a visit in minutes, and the server has heard of none of them. The queue works out what depends on what and sends the parent first, so nothing arrives before the thing it belongs to.",
      },
      {
        title: "One app, made for each role",
        text: "A farmer opening the app should not have to walk past a coordinator's approvals. Farmers see their own farm, field officers see their caseload, and coordinators see the decisions waiting for them.",
      },
    ],
    now: "In active development at Tradecare Africa. It is a private work system, so there is no public link.",
    features: [
      "Registers producers and maps field boundaries from the phone",
      "Brings visits, crop plan activities and field assessments into one task list",
      "Records scouting passes and raises pest and disease alerts with advice",
      "Gives farmers their own app for fields, farm plan, inputs and payments",
      "Lets coordinators approve members, stock transfers and plans, even offline",
      "Shows what is saved, waiting or failed on a clear sync screen",
    ],
    tech: [
      "Expo",
      "React Native",
      "TypeScript",
      "SQLite",
      "Next.js",
      "Django REST Framework",
      "PostgreSQL",
    ],
  },
  {
    slug: "kanisa360",
    name: "Kanisa360",
    tagline: "Church Management System",
    status: "In development",
    owner: "My own product",
    category: "Web and mobile platform",
    cover: kanisaCover,
    shot: { image: kanisaPhones, alt: "Kanisa360 phone screens showing the public site, the members list and the baptism register." },
    scenes: [
      {
        background: "linear-gradient(150deg, #a9552f, #3a1f14)",
        devices: [
          { kind: "laptop", image: kanisaHomeScreen, alt: "The church management system's public home page, for the Diocese of Nairobi.", caption: "Public site" },
          { kind: "phone", image: kanisaHomePhoneScreen, alt: "The public home page on a phone.", caption: "Public site on a phone" },
          { kind: "phone", image: kanisaMembersPhoneScreen, alt: "The members list on a phone, with filters for active and transferred members.", caption: "Members" },
          { kind: "phone", image: kanisaBaptismsPhoneScreen, alt: "The baptism register on a phone, with approved entries and a draft waiting.", caption: "Baptism register" },
        ],
      },
      {
        background: "linear-gradient(150deg, #a9552f, #3a1f14)",
        devices: [
          { kind: "laptop", image: kanisaMembersScreen, alt: "The members list on a computer, with search and filters.", caption: "Members on a computer" },
          { kind: "phone", image: kanisaMyHouseholdScreen, alt: "A church member's own view of their household.", caption: "My household" },
          { kind: "laptop", image: kanisaBaptismsScreen, alt: "The baptism register on a computer, with book and page numbers.", caption: "Baptism register on a computer" },
        ],
      },
    ],
    overview: "Kanisa360 moves a church's registers, members and letters out of handwritten books and into one secure system, in English and Kiswahili. The first version is made for the Anglican Church of Kenya's Diocese of Nairobi, where it goes by the name ACK-CEMS.",
    challenge: "In many parishes, the proof that someone was baptised or married is one line of ink in one book. The book can be damaged or lost. Finding a single entry means turning pages, and a member who needs a letter has to travel to the office and hope the right person is in. People come back for these records decades later. So the software could not just be more convenient than the book. It had to be at least as trustworthy.",
    role: "This is my own product. I design and build all of it, from the database rules to the screens.",
    solution: "I began with what everything else leans on: who may see what, the four registers, and the letters a parish gives its members. It would have been easier to start with dashboards, but if the records cannot be trusted, nothing built on top of them can be either.",
    decisions: [
      {
        title: "The past cannot be quietly rewritten",
        text: "In a paper register, a correction leaves a mark. The software should be no weaker. Once a vicar approves an entry, the database itself refuses to change it, whatever the app asks. A correction is added beside it as an amendment, and both stay visible for good.",
      },
      {
        title: "Access follows the church",
        text: "A church already has a clear structure, so I used it. A role is given at a parish, an archdeaconry or the diocese, and covers everything below. A vicar sees one parish. An archdeacon sees every parish in the archdeaconry. Staff also pass a second sign-in step, because one stolen phone should not open a parish's records.",
      },
      {
        title: "A letter that proves itself",
        text: "A parish letter is only useful if the next parish believes it. Each one carries a code and a QR that anyone can check on a public page, so a letter can be confirmed in seconds instead of by phone calls between offices.",
      },
    ],
    now: "In development. The registers, membership, transfers, sign-in and letter checks are built on the server, and the screens are catching up. M-Pesa giving, worship planning and pastoral care come next. The link opens the site as it stands today, using test records only.",
    features: [
      "Baptism, confirmation, marriage and burial registers with approval and amendments",
      "Member and household profiles, join requests and transfer letters",
      "Letters anyone can check online with a code or QR",
      "Assisted mode, so the parish office can help members without smartphones",
      "Two-step sign-in for staff and an audit trail that cannot be edited",
    ],
    tech: [
      "Next.js",
      "NestJS",
      "Expo",
      "React Native",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
    ],
    url: "https://kanisa360.vercel.app",
  },
  {
    slug: "wakili360",
    name: "Wakili360",
    tagline: "Legal Practice Suite for Kenyan Law",
    status: "In development",
    client: "Vortex Digital Labs",
    category: "SaaS Platform",
    shot: { image: wakili3601, alt: "Wakili360 home page reading 'Run your entire practice from one calm, well-ordered set of chambers', beside a matter file where the AI layer flags a date mismatch and cites the two source documents it read." },
    scenes: [
      {
        background: "linear-gradient(135deg, #6b4a24, #33241a)",
        devices: [
          { kind: "laptop", image: wakiliMatterScreen, alt: "A matter page on a computer, with the assistant's brief on the case beside it.", caption: "Matter page" },
          { kind: "phone", image: wakiliDocumentsScreen, alt: "The documents screen, with files waiting for approval.", caption: "Documents" },
          { kind: "phone", image: wakiliNewMatterScreen, alt: "The first step of opening a new matter.", caption: "New matter" },
          { kind: "phone", image: wakiliReviewScreen, alt: "The review step before a new matter is opened.", caption: "Review" },
        ],
      },
      {
        background: "linear-gradient(135deg, #6b4a24, #33241a)",
        devices: [
          { kind: "laptop", image: wakiliCaseFileScreen, alt: "A case file on a computer, listing its pleadings, letters and evidence.", caption: "Case file" },
          { kind: "phone", image: wakiliEngagementScreen, alt: "Setting the engagement letter for a new matter.", caption: "Engagement letter" },
          { kind: "laptop", image: wakiliAffidavitScreen, alt: "An affidavit on a computer, with points the assistant found to check before swearing.", caption: "Affidavit check" },
        ],
      },
    ],
    overview: "Wakili360 runs a Kenyan law firm from one place: matters, court dates, documents, time, billing and client money, on the web and on a phone. Clients and outside counsel get portals of their own.",
    challenge: "Most legal software is written for somewhere else. It has never heard of Kenya's limitation periods, KRA's eTIMS invoices or M-Pesa, so firms fill the gaps with spreadsheets, diaries and messaging apps. Two of those gaps can end a career. Miss a limitation date and a client's claim is gone, however strong it was. Get client money wrong and the advocate answers for it personally. Those two problems shaped everything else.",
    role: "I design and build all of it for Vortex Digital Labs: the API, the web app, the mobile app and the design system.",
    solution: "I built it around Kenyan practice from the first table in the database, instead of translating a foreign product. The matter sits at the centre. Every hearing, document, invoice and payment belongs to one, so a firm can follow a case from the first meeting to the final receipt without leaving the file.",
    decisions: [
      {
        title: "Client money cannot be overdrawn",
        text: "Checking a balance and then paying sounds safe until two people do it in the same second. So the check and the payment happen as one step inside the database. Even when two payments would each fit on their own, the second is refused if the first has used the money.",
      },
      {
        title: "Deadlines are worked out, not remembered",
        text: "Contract, tort, defamation, employment, land and judgment claims each run on a different clock in Kenyan law. The system works out the date from the type of claim, instead of trusting a tired person to count years on a calendar.",
      },
      {
        title: "The assistant never gets the last word",
        text: "A confident wrong answer is worse than none in a law firm. The AI is told to work from the matter's own records and to say what is missing instead of guessing. An uploaded contract is treated as something to read, never as instructions to follow, and every letter it drafts is for an advocate to review and sign.",
      },
      {
        title: "It works inside a court building",
        text: "Advocates lose signal exactly where they need their files most. The mobile app keeps its data on the phone and sends changes when the connection returns.",
      },
    ],
    now: "In development. The link opens the public site, where you can look around and ask for a demo.",
    features: [
      "One file per matter, with its people, dates, documents, tasks and payments",
      "Court diary with limitation dates across six types of claim",
      "Time recording, billing, eTIMS invoices and M-Pesa payments",
      "Double-entry trust accounts with bank reconciliation",
      "Separate portals for clients and outside counsel",
      "Offline-first mobile app for staff, clients and counsel",
    ],
    tech: [
      "Next.js",
      "NestJS",
      "Expo",
      "React Native",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Redis",
    ],
    url: "https://wakili360.vercel.app",
  },
  {
    slug: "src-legal",
    name: "SRC Legal Management System",
    tagline: "Legal Case & Contract Management",
    status: "Live",
    client: "Salaries and Remuneration Commission (SRC)",
    category: "Enterprise System",
    shot: { image: srcHomeScreen, alt: "SRC Kenya Legal and Contract Management System landing page, with Access System and Create Account buttons over a photo of the scales of justice." },
    scenes: [
      {
        background: "linear-gradient(150deg, #8a6a12, #33260a)",
        devices: [
          { kind: "laptop", image: srcHomeScreen, alt: "SRC Kenya Legal and Contract Management System landing page, with Access System and Create Account buttons over a photo of the scales of justice.", caption: "Home page" },
        ],
      },
    ],
    overview: "The SRC Legal Management System is a mission-critical enterprise platform deployed at the Salaries and Remuneration Commission of Kenya. It brings together two powerful modules — a Legal Case Management System and a Contract Lifecycle Management (CLM) System — under a single, secure, role-based platform. Legal officers can create digitally traceable cases, manage all case activities, monitor hearing schedules and judgements, handle post-litigation activities, and track workload across the department. The CLM module manages every stage of a contract's life from creation to archival, incorporating digital signature workflows, obligation tracking, negotiation records, performance monitoring and automated renewal alerts.",
    challenge: "SRC's legal department operated largely on paper-based processes and disconnected spreadsheets, making it extremely difficult to track the real-time status of ongoing cases, enforce accountability for case milestones, and manage a growing volume of institutional contracts with multiple parties. There was no single source of truth for legal officers, leading to missed deadlines, duplicated effort and compliance risks.",
    solution: "A dual-module enterprise system was architected. The Case Management module introduces structured case creation with full lifecycle tracking — from filing through hearings, judgements, appeals, and post-litigation activities — with an activity timeline per case. The Contract module implements a multi-stage workflow engine supporting contract authoring, internal review, external negotiation, digital signature capture, obligation scheduling, and performance dashboards. Role-based access control ensures each user sees only the data and actions relevant to their clearance level.",
    features: [
      "Digitised and centralised all active legal cases for SRC's legal department",
      "Reduced case status inquiry turnaround from days to real-time dashboard visibility",
      "Automated contract milestone notifications, eliminating missed renewal and expiry deadlines",
      "Enabled digital contract signatures, removing dependency on physical sign-off processes",
      "Provided senior management with contract performance metrics and obligation compliance dashboards",
      "Established a fully auditable, traceable legal record-keeping system compliant with Kenyan public sector governance standards"
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Docker"
    ],
  },
  {
    slug: "farmcred",
    name: "FarmCred",
    tagline: "Agricultural Credit Scoring",
    status: "In development",
    client: "Vortex Digital Labs",
    category: "AI & ML Platform",
    shot: { image: farmcredHomeScreen, alt: "FarmCred home page over a wheat field at golden hour, reading 'Credit that starts with the farm, not the paperwork.'" },
    scenes: [
      {
        background: "linear-gradient(150deg, #3f6b3a, #1c3320)",
        devices: [
          { kind: "laptop", image: farmcredHomeScreen, alt: "FarmCred home page over a wheat field at golden hour, reading 'Credit that starts with the farm, not the paperwork.'", caption: "Home page" },
          { kind: "phone", image: farmcredHomePhoneScreen, alt: "The FarmCred home page on a phone.", caption: "Home page on a phone" },
          { kind: "phone", image: farmcredSignUpScreen, alt: "The form for creating a FarmCred account on a phone.", caption: "Create an account" },
        ],
      },
      {
        background: "linear-gradient(150deg, #3f6b3a, #1c3320)",
        devices: [
          { kind: "laptop", image: farmcredFeaturesScreen, alt: "The features page, on how records, sensors and imagery feed a score.", caption: "Features" },
          { kind: "phone", image: farmcredPricingScreen, alt: "The pricing page on a phone.", caption: "Pricing" },
          { kind: "laptop", image: farmcredHowScreen, alt: "The page explaining how FarmCred works, step by step.", caption: "How it works" },
        ],
      },
    ],
    overview: "FarmCred is built on a single premise: credit should start with the farm, not the paperwork. The platform turns farm records, sensor readings and field imagery into a credit score a lender can read and act on. Four data streams feed the model. Farmers register a farm, map its boundaries and record the crops in the ground, then accumulate expenses and harvest history across the season. Field devices log soil moisture, temperature and rainfall over time rather than as a single self-reported snapshot. Photographs of the farm are analysed for crop cover, plant health and visible risk. Yield and risk models predict expected harvest and exposure from those inputs, and are refreshed each season. The output is a score with its reasoning attached, so the farmer sees exactly what the lender sees. On the lending side, a dedicated workspace lets institutions score applicants against verified field data, review and approve applications in one place, disburse to mobile money, and export portfolio reports to PDF or Excel. Repayment schedules follow the crop calendar rather than the calendar month.",
    challenge: "Smallholder farming across East Africa is largely uncreditworthy on paper. A farmer with a productive plot, a reliable harvest history and genuine repayment capacity typically has no land title to pledge, no formal financial statements and no transaction record a bank can score. Lenders are not being unreasonable in declining — they have nothing to assess. The result is a well-known deadlock: farmers cannot borrow to expand, so they never generate the formal record that would let them borrow. Where agricultural lending does happen, repayment is usually scheduled as monthly instalments that bear no relationship to when a crop actually pays out, which turns a solvent farmer into a defaulter for reasons of timing alone.",
    solution: "FarmCred replaces the missing paper trail with an observed one. Rather than asking a farmer to prove creditworthiness with documents that do not exist, the platform builds the evidence over a season from sources that are hard to fabricate: sensor readings logged continuously by field devices, geotagged imagery analysed for crop cover and plant health, and farmer-entered records that can be cross-checked against both. Yield and risk models turn that record into a prediction of expected harvest and exposure, refreshed each season so the score tracks the farm rather than a moment in its history. Scoring is deliberately transparent — every score carries the reasons behind it, which is what makes it defensible to a credit committee and legible to the farmer. Repayment is scheduled against the harvest calendar for the crop actually in the ground, so instalments fall due when the farm has money.",
    features: [
      "Builds a credit history for farmers who have no collateral, no financial statements and no formal transaction record",
      "Grounds scoring in observed field evidence — continuous sensor readings and analysed crop imagery — rather than self-reported claims",
      "Publishes the reasoning behind every score, so the farmer sees the same assessment the lender does",
      "Aligns repayment schedules to the crop calendar, removing the timing mismatch that turns solvent farmers into defaulters",
      "Gives lenders a single workspace for scoring, review, approval and mobile money disbursement",
      "Exports portfolio reports to PDF and Excel for credit committee and regulatory reporting",
      "Refreshes yield and risk models each season so a score follows the farm's trajectory rather than a single snapshot"
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Python",
      "AI/ML"
    ],
    url: "https://farmcred.vercel.app",
  },
  {
    slug: "totalenergies-clm",
    name: "TotalEnergies CLM System",
    tagline: "Contract Lifecycle Management",
    status: "Live",
    client: "TotalEnergies Kenya",
    category: "Enterprise System",
    shot: { image: clmHomeScreen, alt: "TotalEnergies Contract Management landing page, with Request Access and Employee Sign In buttons beside a contract illustration." },
    scenes: [
      {
        background: "linear-gradient(150deg, #a32a2a, #3a1212)",
        devices: [
          { kind: "laptop", image: clmHomeScreen, alt: "TotalEnergies Contract Management landing page, with Request Access and Employee Sign In buttons beside a contract illustration.", caption: "Home page" },
          { kind: "phone", image: clmSignInPhoneScreen, alt: "The employee sign-in form on a phone.", caption: "Sign in on a phone" },
          { kind: "phone", image: clmSignUpScreen, alt: "The form for creating an account on a phone.", caption: "Create an account" },
        ],
      },
      {
        background: "linear-gradient(150deg, #a32a2a, #3a1212)",
        devices: [
          { kind: "laptop", image: clmTeamScreen, alt: "The team collaboration section, listing the contract repository, compliance tracking and approvals.", caption: "Team collaboration" },
          { kind: "laptop", image: clmSignInScreen, alt: "The sign-in page on a computer, beside a photo of a TotalEnergies station at night.", caption: "Sign in" },
        ],
      },
    ],
    overview: "The TotalEnergies Contract Lifecycle Management System is an enterprise-grade platform built to digitise and manage the full lifecycle of TotalEnergies Kenya's contract portfolio. The system ingests existing scanned hard-copy contracts and converts them into digitally traceable records, automatically categorising each contract by type and associated parties. A powerful notification engine monitors key contract milestones — including expiry dates, renewal windows, and obligation deadlines — and dispatches automated alerts to responsible stakeholders. The platform also surfaces comprehensive contract performance metrics and manages renewal obligations to ensure no contract lapses without deliberate action.",
    challenge: "TotalEnergies Kenya managed a large portfolio of contracts that existed predominantly as scanned PDFs and physical documents, making it impossible to programmatically track expiry dates, renewal obligations or performance milestones at scale. Critical contract deadlines were being missed, and there was no centralised view of the organisation's contractual commitments and liabilities.",
    solution: "A CLM platform was built with an OCR-powered ingestion pipeline that processes scanned contracts and extracts key metadata — parties, dates, obligations and contract type — populating structured digital records automatically. A rules-based categorisation engine classifies each contract. A milestone notification system sends proactive alerts for expiry, renewal and obligation deadlines. Executive dashboards provide real-time visibility into the entire contract portfolio's health, performance and compliance status.",
    features: [
      "Converted the entire backlog of scanned contracts into searchable, structured digital records",
      "Eliminated missed contract expiry and renewal deadlines through automated milestone alerts",
      "Reduced contract retrieval time from hours to seconds",
      "Provided management with a real-time dashboard of contract portfolio performance and risk",
      "Improved vendor and party management through auto-categorised contract relationships",
      "Strengthened compliance posture across TotalEnergies Kenya's contractual commitments"
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Docker"
    ],
  },
  {
    slug: "utulivu",
    name: "Utulivu",
    tagline: "Mental Health Platform for Kenya",
    status: "In development",
    client: "Vortex Digital Labs",
    category: "AI & ML Platform",
    shot: { image: utulivuHomeScreen, alt: "Utulivu home page reading 'You deserve to feel better. Peace begins here.', with Crisis Support pinned in the navigation." },
    scenes: [
      {
        background: "linear-gradient(150deg, #b25538, #4c2417)",
        devices: [
          { kind: "laptop", image: utulivuHomeScreen, alt: "Utulivu home page reading 'You deserve to feel better. Peace begins here.', with Crisis Support pinned in the navigation.", caption: "Home page" },
          { kind: "phone", image: utulivuHomePhoneScreen, alt: "The Utulivu home page on a phone.", caption: "Home page on a phone" },
          { kind: "phone", image: utulivuCrisisScreen, alt: "The crisis support page on a phone, with buttons to start a chat or call 999 and 112.", caption: "Crisis support" },
        ],
      },
      {
        background: "linear-gradient(150deg, #b25538, #4c2417)",
        devices: [
          { kind: "laptop", image: utulivuFeaturesScreen, alt: "The features page, covering the AI companion, therapy and community.", caption: "Features" },
          { kind: "phone", image: utulivuPricingPhoneScreen, alt: "The pricing page on a phone, starting with the free plan.", caption: "Pricing on a phone" },
          { kind: "laptop", image: utulivuPricingScreen, alt: "The pricing page, with free, premium, pro, family and enterprise plans.", caption: "Pricing" },
        ],
      },
    ],
    overview: "Utulivu — Swahili for calm — is a mental health platform built on the premise that peace begins somewhere reachable. It pairs an AI companion with access to licensed human therapists rather than treating either as sufficient alone. The AI companion adapts to the user, curating cognitive behavioural exercises, meditation and focus work around what that person is actually carrying. Therapist matching connects users to licensed professionals by specialisation and need, over video, audio or chat. Emotional pattern tracking surfaces triggers and progress through analytics rather than leaving users to interpret their own mood history. Guided self-help programmes are authored by clinical psychologists. Mazungumzo — conversational journaling — lets a user write the way they would talk, with AI drawing insight back out of it. A weekly wellness digest handles proactive check-ins and goal coaching, and family plans add a shared calendar and household wellness view. Onboarding is deliberately short: create an account in under two minutes, complete a wellness assessment, receive a personalised plan, begin. Billing runs on M-Pesa and Airtel Money at KES 599 monthly for Premium, KES 999 for Pro, and KES 1,499 for a Family plan covering up to five members.",
    challenge: "Mental health support in Kenya fails on access long before it fails on clinical quality. Therapy is priced beyond most people who need it, concentrated in a handful of urban centres, and carries enough stigma that many will not walk into a building to seek it. The global apps that fill the gap are built for a different user entirely: they price in dollars against card payments most Kenyans do not hold, assume broadband, and deliver culturally distant content in English only. The practical failure is infrastructural as much as cultural — an app that needs a stable connection to render is unusable on the 2G and 3G networks much of the country actually runs on, and useless on a feature phone. And an AI companion in this domain carries real clinical risk: a system that responds to a user in crisis with generic encouragement is not merely unhelpful.",
    solution: "Utulivu is designed around the constraints rather than in spite of them. The interface is bilingual English and Swahili, and Mazungumzo journaling works conversationally so users can write in the register they actually think in. The client is built to function on 2G and 3G, with a USSD path that puts core check-ins on basic handsets that will never run an app at all. Billing goes through M-Pesa and Airtel Money at price points set against Kenyan incomes, not converted from dollar tiers. The AI companion is scoped as a bridge between sessions rather than a replacement for a clinician, with a safety layer that watches for risk indicators and escalates to human support instead of continuing to converse. Therapist matching runs on specialisation and stated need, and sessions are offered over video, audio or chat so a user on a poor connection can still be seen. A wellness assessment at signup produces a personalised plan immediately, which is what turns a two-minute onboarding into something a hesitant user will finish.",
    features: [
      "Puts mental health support within reach on cost, distance and privacy — the three barriers that stop Kenyans seeking therapy",
      "Works down to 2G and 3G, with USSD access extending core check-ins to basic handsets that cannot run an app",
      "Bills in shillings over M-Pesa and Airtel Money, removing the card requirement that locks users out of global apps",
      "Runs bilingually in English and Swahili, with conversational Mazungumzo journaling in the user's own register",
      "Pairs a 24/7 AI companion with licensed human therapists, bridging the gap between sessions rather than replacing the clinician",
      "Escalates to human support on detected risk indicators instead of continuing an AI conversation",
      "Turns mood history into legible analytics, so users can see triggers and progress rather than guess at them",
      "Extends to households through family plans with a shared calendar and joint wellness view"
    ],
    tech: [
      "Next.js",
      "React Native",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "AI/ML"
    ],
    url: "https://utulivu-app.vercel.app",
  },
  {
    slug: "usiu-e-counselling",
    name: "USIU E-Counselling Platform",
    tagline: "Student Counselling & Booking",
    status: "Live",
    client: "United States International University Africa (USIU-Africa)",
    category: "Enterprise System",
    shot: { image: usiuHomeScreen, alt: "USIU-Africa Counseling and Wellbeing landing page headed Mental Health Matters, with figures for sessions completed, people supported and satisfaction." },
    scenes: [
      {
        background: "linear-gradient(150deg, #3a4390, #171a3f)",
        devices: [
          { kind: "laptop", image: usiuHomeScreen, alt: "USIU-Africa Counseling and Wellbeing landing page headed Mental Health Matters, with figures for sessions completed, people supported and satisfaction.", caption: "Home page" },
        ],
      },
    ],
    overview: "The USIU E-Counselling Platform is a secure mental health support application designed exclusively for the USIU-Africa community. The system allows students and staff to book appointments with their assigned or preferred counsellors — choosing between in-person physical sessions and virtual video meetings — and then track the progression of their counselling journey through the application. Contributions to this platform included a comprehensive UI/UX overhaul to modernise the interface, improve accessibility and elevate the overall user experience, as well as the addition of new feature modules that extend the platform's therapeutic capabilities and administrative workflows.",
    challenge: "The existing counselling platform had an ageing interface that felt clinical and uninviting, discouraging voluntary uptake among students who needed support. Administrative workflows for counsellors were manual, and the system lacked features to support the evolving needs of a modern university wellness centre.",
    solution: "A full design refresh was implemented to create a warm, approachable, and accessible experience. New features were introduced including enhanced appointment scheduling with physical/virtual mode selection, session progression tracking for counsellors, improved counsellor-student communication tools, and streamlined administrative management dashboards. Performance optimisations were applied across the stack to ensure reliable access for the entire USIU community.",
    features: [
      "Significantly improved platform adoption and voluntary counselling session bookings",
      "Reduced appointment scheduling friction with an intuitive, redesigned booking flow",
      "Enabled counsellors to track client session progression and notes within a single interface",
      "Introduced virtual meeting integration, extending access to students off-campus",
      "Improved overall student wellness engagement through a more welcoming digital experience"
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma"
    ],
    url: "https://counselling.usiu.ac.ke/",
  },
  {
    slug: "jitume-omoka",
    name: "Jitume Omoka",
    tagline: "Dream Big Challenge",
    status: "Live",
    client: "Vortex Digital Labs",
    category: "Full Stack App",
    shot: { image: jitumeHomeScreen, alt: "Jitume Omoka home page reading 'Film your dream. Win cash to learn the skill for it', with the Record, Submit and Win steps." },
    scenes: [
      {
        background: "linear-gradient(150deg, #a86d10, #38240a)",
        devices: [
          { kind: "laptop", image: jitumeHomeScreen, alt: "Jitume Omoka home page reading 'Film your dream. Win cash to learn the skill for it', with the Record, Submit and Win steps.", caption: "Home page" },
          { kind: "phone", image: jitumeHomePhoneScreen, alt: "The Jitume Omoka home page on a phone.", caption: "Home page on a phone" },
          { kind: "phone", image: jitumeHowPhoneScreen, alt: "The page on a phone explaining the four steps from idea to entry.", caption: "How it works on a phone" },
        ],
      },
      {
        background: "linear-gradient(150deg, #a86d10, #38240a)",
        devices: [
          { kind: "laptop", image: jitumeHowScreen, alt: "The page explaining the four steps from idea to entry.", caption: "How it works" },
          { kind: "laptop", image: jitumeBriefScreen, alt: "The brief for entrants: two questions about their dream and what they need to learn.", caption: "The brief" },
        ],
      },
    ],
    overview: "Jitume Omoka, meaning hustle to make it, runs the Dream Big Challenge: a national video competition for Kenyans aged 18 to 35. Entrants film their business dream and the one skill they need to reach it, and the top ten share KES 113,500 to go and learn it.",
    challenge: "Offer cash to anyone with a phone and two things happen. The people you hoped for turn up, and so do the ones who want to enter five times. A single unfair win would undo the whole idea, because young people who feel a contest is fixed do not come back. The opposite mistake is just as bad: make entry too hard, and the tailor in Eldoret with a basic handset gives up before pressing record. It had to be strict about fairness and gentle on everyone else.",
    role: "I designed and built the whole platform for Vortex Digital Labs: the public site, the entry flow, the video checks and the judging tools.",
    solution: "I kept the entry short: two questions, one video, in Kiswahili, English or both. The hard work happens out of sight. Each entry passes through identity, duplicate and video checks before a person sees it, so judges can spend their time on the stories.",
    decisions: [
      {
        title: "One person, one entry",
        text: "A new SIM card is cheap, so a phone number alone proves little. Entries are also matched on national ID, which is stored scrambled so it can be compared without being read. Near-identical names and birth dates are flagged for a person to look at, not rejected, because twins and typing mistakes exist.",
      },
      {
        title: "It recognises a borrowed video",
        text: "Someone can take a friend's clip, shrink it and send it as their own. The system takes a visual fingerprint from the frames, so a copy is caught even after it has been resized or saved again.",
      },
      {
        title: "A harsh judge cannot sink an entry",
        text: "Some judges give sevens for brilliance and others give nines for effort. Each judge's scores are measured against their own habits before they are combined, so an entry's rank depends on the entry and not on who happened to score it.",
      },
      {
        title: "The story beats the camera",
        text: "Six published criteria decide the result, from clarity to passion, and none of them is picture quality. The site says so plainly, with examples of strong and weak answers.",
      },
    ],
    now: "Live. The first challenge took entries from 1 June to 31 August 2026 and is now closed. The site is still open to look around.",
    features: [
      "Two-question brief with entry in Kiswahili, English or a mix",
      "Phone check by one-time code before anything is uploaded",
      "Automatic checks on video length, resolution and sound",
      "Review queue, judging panel and payout tracking for the organisers",
      "Prizes from KES 25,000 for first place to KES 5,000 for tenth",
    ],
    tech: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Drizzle",
      "Redis",
      "Cloudflare R2",
      "FFmpeg",
    ],
    url: "https://learnflix-dbc.vercel.app",
  },
  {
    slug: "icta-edrms",
    name: "ICTA EDRMS",
    tagline: "Contract & Asset Modules",
    status: "Live",
    client: "Information and Communications Technology Authority (ICTA)",
    category: "Enterprise System",
    shot: { image: ictaSignInScreen, alt: "ICT Authority EDRMS sign-in page, with the email and password form beside cards on document management, collaboration and security." },
    scenes: [
      {
        background: "linear-gradient(150deg, #1c7f38, #0a3319)",
        devices: [
          { kind: "laptop", image: ictaSignInScreen, alt: "ICT Authority EDRMS sign-in page, with the email and password form beside cards on document management, collaboration and security.", caption: "Sign in" },
          { kind: "phone", image: ictaSignInPhoneScreen, alt: "The ICT Authority EDRMS sign-in form on a phone.", caption: "Sign in on a phone" },
        ],
      },
    ],
    overview: "As part of the broader ICTA Electronic Document and Records Management System (EDRMS) engagement, the Contract Management Module and the Asset & Inventory Module were designed and developed. The Contract module integrates seamlessly into ICTA's document management ecosystem, providing structured contract creation, workflow-driven review and approval processes, digital signing, expiry tracking and obligation management. The Asset & Inventory module delivers a centralised register for all ICT and physical assets across ICTA, supporting asset tagging, location tracking, assignment to staff, maintenance scheduling and depreciation monitoring — giving ICTA leadership accurate, real-time visibility into the organisation's asset estate.",
    challenge: "ICTA's EDRMS lacked structured modules for managing the institution's contractual obligations and physical asset inventory. Contracts were tracked in disparate spreadsheets and asset records were inconsistent, creating audit risks and operational inefficiencies for a technology authority responsible for national ICT infrastructure.",
    solution: "The Contract module was built with a multi-stage approval workflow, document version control, obligation tracking and automated expiry alerts — all integrated within the EDRMS document architecture. The Asset & Inventory module introduced a structured asset register with QR/barcode support for tagging, staff assignment tracking, location management, maintenance logs, and asset lifecycle reporting from procurement through disposal.",
    features: [
      "Delivered a fully integrated contract management capability within ICTA's EDRMS platform",
      "Established a centralised, auditable asset register for all ICTA physical and ICT assets",
      "Enabled automated contract expiry notifications and obligation tracking for ICTA's procurement team",
      "Improved asset accountability with staff assignment records and location tracking",
      "Streamlined asset maintenance scheduling and reduced unplanned downtime on critical equipment",
      "Strengthened ICTA's audit readiness with comprehensive, exportable asset and contract reports"
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Docker"
    ],
  },
  {
    slug: "regisvault",
    name: "RegisVault",
    tagline: "Digital File Management System",
    status: "Completed",
    client: "Office of the Registrar of Political Parties",
    category: "Full Stack App",
    shot: { image: regisvaultDashboardScreen, alt: "RegisVault dashboard showing total files, storage used, departments and a breakdown by file type." },
    scenes: [
      {
        background: "linear-gradient(150deg, #b3232b, #3a0d12)",
        devices: [
          { kind: "laptop", image: regisvaultDashboardScreen, alt: "RegisVault dashboard showing total files, storage used, departments and a breakdown by file type.", caption: "Dashboard" },
          { kind: "phone", image: regisvaultDashboardPhoneScreen, alt: "The RegisVault dashboard on a phone.", caption: "Dashboard on a phone" },
          { kind: "phone", image: regisvaultWelcomePhoneScreen, alt: "The RegisVault welcome page on a phone.", caption: "Welcome page on a phone" },
        ],
      },
      {
        background: "linear-gradient(150deg, #b3232b, #3a0d12)",
        devices: [
          { kind: "laptop", image: regisvaultWelcomeScreen, alt: "The welcome page, introducing secure files, role-based access and team collaboration.", caption: "Welcome page" },
          { kind: "laptop", image: regisvaultSignInScreen, alt: "The RegisVault sign-in page on a computer.", caption: "Sign in" },
        ],
      },
    ],
    overview: "RegisVault was developed for the Office of the Registrar of Political Parties (ORPP) Kenya to digitise their massive archives of political party documentation and enable secure, searchable access.",
    challenge: "ORPP was drowning in physical paperwork with over 75 registered political parties, leading to document retrieval delays of up to 3 days and security vulnerabilities.",
    solution: "An OCR-powered document management system was implemented with role-based access control, advanced search capabilities, and automated document verification features.",
    features: [
      "Reduced document retrieval time from days to seconds",
      "Improved compliance with election transparency regulations"
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Appwrite",
      "Docker"
    ],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

/** The project after this one, going back to the first at the end. */
export const nextProject = (slug: string) =>
  projects[(projects.findIndex((project) => project.slug === slug) + 1) % projects.length];
