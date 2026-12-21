# Anderson Mwangi, portfolio

Personal site of [Anderson Mwangi](https://github.com/Andymwangi), a full-stack and mobile engineer in Nairobi. One home page, plus a case study for each of the six main projects.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 3, Zod, Nodemailer and Vitest.

## Pages

| Path | Purpose |
| --- | --- |
| `/` | Work, experience and contact |
| `/work/[slug]` | Case studies |
| `/privacy` | What the site stores |
| `POST /api/contact` | Sends a message by email |

## Getting started

Requires Node.js 22.12 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The contact form needs `GMAIL_EMAIL` and `GMAIL_APP_PASSWORD`, using a [Gmail app password](https://support.google.com/accounts/answer/185833). Without them it asks visitors to email instead.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build, including type checks |
| `npm test` | Tests |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |

## Editing content

| What | Where |
| --- | --- |
| Projects and case studies | `lib/content/projects.ts` |
| Roles, degree, certificates, tools | `lib/content/experience.ts` |
| Links, clients, CV file | `lib/site.ts` |
| Colours | `app/globals.css` |

Approved designs are in `design/portfolio.pen`. Type is Hedvig Letters Serif and Hanken Grotesk.

## Licence

All rights reserved unless otherwise noted.
