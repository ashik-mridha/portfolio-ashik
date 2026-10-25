# Ashik Mridha - Portfolio

Personal portfolio of **Ashik Mridha**, MERN Stack Developer from Bangladesh. Built with Next.js (App Router), Tailwind CSS 4 and Framer Motion, with a light/dark design system, scroll-triggered animation, a working contact form and a full SEO setup.

## Features

- **Design system** - navy / indigo-violet / cyan palette as CSS variables, light + dark themes (dark by default, system theme available), glass cards, gradient borders, grain and an animated gradient-mesh background.
- **Animation** - first-visit logo intro (skipped on repeat visits), hero entrance, typewriter roles, magnetic buttons, scroll reveals, count-up numbers, scroll progress bar, scrollspy navbar with a shared-layout active pill, hide-on-scroll navbar, 3D tilt + cursor spotlight cards, custom cursor, page transitions. Everything respects `prefers-reduced-motion`; decorative effects are off on touch devices.
- **Projects** - tag filter on the home page; `/projects` adds search and sorting; `/projects/[id]` has a screenshot lightbox, features, tech stack, live / client / server links, previous / next navigation and related projects, plus per-project metadata and OG image.
- **Contact form** - client and server validation, honeypot, in-memory rate limit, loading / success / error states, Resend or Formspree delivery with a graceful `mailto:` fallback.
- **Command palette** - `Ctrl/Cmd + K`: jump to sections/pages, toggle theme, copy email/phone, open socials, download the resume.
- **Extras** - toast notifications, live Bangladesh local time + availability badge, GitHub repos section (public API, cached for 1 hour), back-to-top button, mobile "Let's talk" CTA, skip-to-content link, optional analytics.
- **SEO** - metadata template, canonical URLs, Open Graph / Twitter cards, generated OG images, JSON-LD `Person`, `sitemap.xml`, `robots.txt`, web manifest and a profile-photo icon set (favicon, apple-icon, PWA icons) generated from `src/assets/profile/ashik.jpg`.

## Tech stack

Next.js 16 (App Router, JavaScript) · React 19 + React Compiler · Tailwind CSS 4 · Framer Motion · next-themes · HeroUI (toasts) · react-icons

## Getting started

```bash
npm install
cp .env.example .env.local   # optional - see Environment variables
npm run dev                  # http://localhost:3000
```

| Script          | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the dev server             |
| `npm run build` | Production build                 |
| `npm run start` | Serve the production build       |
| `npm run lint`  | ESLint                           |

## Where to edit content

| What | File |
| --- | --- |
| Name, roles, contact details, social links, education, availability, intro on/off | `src/lib/site.js` |
| Projects (text, links, tags, screenshots) | `src/data/projects.js` (screenshots in `src/assets/projects/`) |
| Skills and tools | `src/data/skills.js` |
| Colors / radius / type scale | `src/app/globals.css` (CSS variables at the top) |
| Resume (Google Drive file ID / links) | `src/lib/site.js` -> `resume` |

### Resume

The CV lives on Google Drive. Navbar, hero and command palette use `site.resume` (view + direct-download links). The Drive file must be shared as **Anyone with the link can view**, otherwise visitors see a "Request access" page.

## Environment variables

Copy `.env.example` to `.env.local` (never commit it). Everything is optional.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL used for canonical links, sitemap and OG images. Falls back to Vercel's production URL, then `http://localhost:3000`. |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Send contact messages with [Resend](https://resend.com). `CONTACT_TO_EMAIL` defaults to the email in `site.js`; `CONTACT_FROM_EMAIL` defaults to Resend's `onboarding@resend.dev` sandbox sender (use a verified domain in production). |
| `FORMSPREE_ENDPOINT` | Alternative: full [Formspree](https://formspree.io) endpoint URL. Used only when no Resend key is set. |
| `GITHUB_TOKEN` | Raises the GitHub API rate limit for the repos section. A token without scopes is enough. |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Enables Plausible analytics. |
| `NEXT_PUBLIC_VERCEL_ANALYTICS` | Set to `1` to load Vercel Web Analytics (enable it in the Vercel dashboard first). |

### Contact form behaviour

1. Provider configured: the message is emailed and the visitor sees a success state.
2. No provider configured: the API answers `503 not_configured` and the form opens the visitor's email app with the message pre-filled (`mailto:`), so nothing is lost.

The rate limit (5 messages / 10 minutes / IP) is in-memory, so on serverless platforms it is per instance. It is a basic abuse guard, not a hard limit.

## Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel choose **Add New -> Project** and import it (framework: Next.js, defaults are fine).
3. Add the environment variables you need under **Settings -> Environment Variables**.
4. Deploy. Set `NEXT_PUBLIC_SITE_URL` to your final domain (or custom domain) and redeploy so the sitemap and OG URLs match.

## Project structure

```
src/
  app/                 routes, metadata files (sitemap, robots, manifest, OG images), API route
  components/
    animations/        Reveal, Counter, Magnetic, Typewriter, Marquee, ScrollProgress, CustomCursor
    layout/            Navbar, Footer, CommandPalette, Preloader, Background, BackToTop, StickyCTA
    sections/          Hero, About, Expertise, Skills, Projects, GitHubActivity, Contact
    ui/                Button, Card, Badge/Tag, Container, SectionHeading, ThemeToggle, StatusBadge, Logo
  data/                projects.js, skills.js
  hooks/               useScrollSpy, useMediaQuery, useMotionPrefs
  lib/                 site config, validation, GitHub fetch, clipboard/toast helpers
```
