# Guillermo Laviero Correia — Portfolio

Personal portfolio of a Full Stack Developer, built with Next.js and TypeScript. It's available in English, Spanish and Portuguese and built with technical SEO in mind.

<!-- TODO: add the live URL once it's deployed on Vercel -->

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![i18next](https://img.shields.io/badge/i18next-EN_%7C_ES_%7C_PT-26A69A?logo=i18next&logoColor=white)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png">
  <img alt="Portfolio home page: name, role, short description and a code editor in the background" src="docs/screenshot-light.png">
</picture>

## Features

- **Three languages (EN · ES · PT).** Every page lives under a language prefix (`/en`, `/es`, `/pt`). Visitors without one are redirected based on their saved preference, then their browser language, then English.
- **Light and dark theme.** The choice is remembered, and the page never flashes the wrong theme on load.
- **Technical SEO:**
  - per-language metadata
  - canonical URLs
  - `hreflang` alternates with `x-default`
  - `sitemap.xml` and `robots.txt`
  - an Open Graph image generated for each language
  - JSON-LD structured data (`Person`)
  - a web app manifest
- **Server-rendered tech logos.** The colored logos are inlined as SVG on the server with Iconify, with no icon JavaScript sent to the browser.
- **Accessibility:** a skip-to-content link, semantic landmarks, labelled controls and keyboard-friendly navigation.
- **One page per section.** Each section of the home page has its own page (for example `/en/skills`), ready to grow with more detail.
- **Translation checks.** A test makes sure every language has the same keys and placeholders.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components, Turbopack), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| i18n | i18next, react-i18next |
| Icons | lucide-react, Iconify (`logos` set) |
| Quality | ESLint, Node's built-in test runner |

## Getting started

**Requirements:** Node.js 22.18 or newer, because the tests run TypeScript directly. The project is developed on Node 24.

```bash
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_SITE_URL
npm run dev
```

Open [http://localhost:5000](http://localhost:5000). It redirects to the right language.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server on port 5000 |
| `npm run build` | Creates the production build |
| `npm start` | Serves the production build on port 5000 |
| `npm run lint` | Runs ESLint |
| `npm test` | Checks that all translation files match |

### Environment variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site, without a trailing slash. Used for canonical URLs, Open Graph, the sitemap and robots.txt. Defaults to `http://localhost:5000`. |

## Project structure

```text
src/
├── app/
│   ├── [lng]/              # every page, under its language prefix
│   │   ├── page.tsx        # home page
│   │   ├── about/ … contact/   # one page per section
│   │   └── opengraph-image.tsx
│   ├── i18n/               # i18next setup and translations (locales/<lng>/*.json)
│   ├── sitemap.ts · robots.ts · manifest.ts
│   └── globals.css         # theme colors and global styles
├── components/             # header, footer, switchers and section content
├── config/                 # site info and the list of sections
├── data/portfolio.ts       # projects and skills
├── lib/theme.ts            # light/dark theme helpers
└── proxy.ts                # redirects to the right language
```

## Editing the content

| To change… | Edit |
| --- | --- |
| Name, links and site details | `src/config/site.ts` |
| Projects, technical skills and soft skills | `src/data/portfolio.ts` |
| Any visible text | `src/app/i18n/locales/<lng>/*.json`, in all three languages (`npm test` reports anything missing) |
| Section order and numbering | `src/config/sections.ts` |
| Hero background | `scripts/generate-hero-bg.mjs`, then run `node scripts/generate-hero-bg.mjs` |

## Deployment

The site is deployed on [Vercel](https://vercel.com):

1. Import this repository into Vercel. It detects Next.js automatically.
2. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
3. Each push to `main` deploys to production, and each pull request gets its own preview URL.

## Contact

- LinkedIn: [Guillermo Laviero Correia](https://www.linkedin.com/in/guillermo-laviero-correia-03a017175/)
- GitHub: [@Guille-LC](https://github.com/Guille-LC)
