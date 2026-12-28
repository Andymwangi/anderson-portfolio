# Anderson Mwangi — Portfolio

Personal site for [Anderson Mwangi](https://github.com/Andymwangi), a full-stack developer focused on cybersecurity, cloud engineering, and enterprise systems. Based in Nairobi, Kenya.

One page holds the work, experience, services, stack, education and about sections, with a short contact block. The contact form and rates have their own page. Each project opens in a window and also has its own address.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router) and React 19
- TypeScript, with Zod for validation
- Tailwind CSS
- Nodemailer for contact mail
- next-themes for light and dark
- Vitest

## Pages

| Path | Purpose |
| --- | --- |
| `/` | Home, with every section |
| `/work/[slug]` | One page per project |
| `/contact` | Contact form for roles and projects, with rates for projects |
| `/privacy`, `/terms`, `/cookies` | Legal |
| `POST /api/contact` | Checks an enquiry and sends it over SMTP |

The older pages (`/about`, `/projects` and so on) redirect to the matching section.

## Editing content

- Projects: `lib/content/projects.ts`
- Roles, services, certificates and skills: `lib/content/profile.ts`
- Rates and form choices: `lib/contact-form.ts`
- Name, links and CV: `lib/site.ts`

## Getting started

Requires Node.js 20+ and npm.

```bash
git clone https://github.com/Andymwangi/anderson-portfolio.git
cd anderson-portfolio
npm install
cp .env.example .env.local   # then fill in values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm test` | Unit tests |

## Environment

Create `.env.local` (gitignored). Contact mail will fail until Gmail credentials are set.

```env
# Required for /api/contact (Gmail SMTP, app password)
GMAIL_EMAIL=
GMAIL_APP_PASSWORD=

# Optional, defaults to Andymwangi
GITHUB_CONTRIBUTIONS_USER=Andymwangi
```

Use a [Gmail app password](https://support.google.com/accounts/answer/185833), not the account password.

## Project layout

```
app/            Routes, layout, global styles, contact API
components/     Shared parts, home sections, project window and page
lib/            Content, validation, API clients
public/         Images and CV
design/         Approved pen.dev design and its images
```

Colours live in `app/globals.css`. Type is Familjen Grotesk through `next/font`.

## Licence

Private portfolio. All rights reserved unless otherwise noted.
