# Kolin Biju Kulangara — Portfolio

Cinematic, monochrome single-page portfolio built with Next.js (App Router), React, TypeScript, Tailwind CSS v4 and Framer Motion.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack, static prerendered page)
- **UI:** React 19 function components and hooks, TypeScript strict mode
- **Styling:** Tailwind CSS v4 theme tokens plus component styles in `src/styles/globals.css`
- **Animation:** Framer Motion (`LazyMotion` with the `domAnimation` feature set, honours `prefers-reduced-motion`): hero scroll parallax and fades, word-by-word headings, scroll-linked project and portrait parallax, scroll-drawn timeline lines, a count-up achievement rank and a CSS tools marquee
- **Stars** Two canvas layers drift across the hero background and inside the portrait mask. Reduced motion keeps the stars still. Both layers pause offscreen.
- **Icons:** Lucide React for UI icons; small typed SVG components for GitHub, LinkedIn, Instagram and X
- **Images and fonts:** `next/image` (AVIF/WebP, responsive sizes) and `next/font` (self-hosted Space Grotesk and Inter)
- **Contact form:** Formspree (public form ID from an environment variable)
- **Tooling:** ESLint (flat config, `eslint-config-next`), Prettier with the Tailwind plugin, strict TypeScript

## Getting started

```bash
npm install
cp .env.example .env.local   # optional: adjust the Formspree ID or site URL
npm run dev                  # http://localhost:3000
```

Open http://localhost:3000 for development. The deployed site is https://k0l1n1.github.io/PORTFOLIO/.

## Scripts

| Command                | What it does                                       |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Start the development server                       |
| `npm run build`        | Create the production build                        |
| `npm run start`        | Serve the production build                         |
| `npm run typecheck`    | Generate route types and run `tsc --noEmit`        |
| `npm run lint`         | Run ESLint                                         |
| `npm run lint:fix`     | Run ESLint and fix safe issues                     |
| `npm run format`       | Format the project with Prettier                   |
| `npm run format:check` | Check formatting without changing files            |
| `npm run check`        | Typecheck, lint, format check and production build |

## Environment variables

| Variable                        | Required | Purpose                                                       |
| ------------------------------- | -------- | ------------------------------------------------------------- |
| `NEXT_PUBLIC_FORMSPREE_FORM_ID` | No       | Public Formspree form ID. Defaults to the existing live form. |
| `NEXT_PUBLIC_SITE_URL`          | No       | Public site URL, used for absolute Open Graph image URLs.     |

Both values are public (they are sent to the browser). Never put secrets in `NEXT_PUBLIC_*` variables. Real secrets, if ever needed, belong in server-only variables without the prefix.

## Project structure

```
public/
  portrait.jpg              Grayscale outdoor portrait used in the About section
  portrait-hero.png         Dark side-profile silhouette (transparent cut-out) used in the hero
src/
  app/
    layout.tsx              Fonts, metadata, viewport and MotionProvider
    page.tsx                Page composition (server component)
    icon.svg                Favicon
  components/
    animations/             MotionProvider, Reveal, StarField
    layout/                 Header, side nav, mobile menu, cursor, scroll progress, footer
    projects/               ProjectCard, ProjectVisual, CaseStudyDialog, five SVG visuals
    sections/               Hero, About, Projects, Skills, Experience, Achievements, Contact, ContactForm
    ui/                     Buttons, links, headings, tags, section header/intro, brand icons, social links, tools marquee
  config/
    site.ts                 Identity, navigation, socials, contact settings
    content.ts              About, skills, experience, achievement, headings
    projects.ts             Projects, case studies and earlier work
  hooks/                    useActiveSection, useMediaQuery, useScrollLock
  services/contact.ts       Formspree validation and submission with typed results
  styles/globals.css        Tailwind import, theme tokens, base and component styles
  types/                    Portfolio and contact form types
  utils/                    cn, animation easing, scroll lock
```

## Notes

- The page is prerendered as static HTML. There is no backend or database because the portfolio does not need one.
- Project visuals are hand-drawn inline SVGs. Replace them with real screenshots when available.
- The fitness tracker and Clip-Max link to public repositories. HexGuard links to its case study only.
- Bio, education, internship, projects and social links come from the public GitHub, LinkedIn, Instagram and X profiles.
- `IMG_0985.JPG` in the repository root is the original colour photo. `public/portrait.jpg` is the grayscale About photo; `public/portrait-hero.png` is the dark edge-lit side-profile cut-out shown in front of the hero ring light.

## Browser checks for GitHub Pages

Build the static site and run the smoke tests from the repository root with Python 3 and Playwright installed.

```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/PORTFOLIO NEXT_PUBLIC_SITE_URL=https://k0l1n1.github.io/PORTFOLIO npm run build
python -m pip install playwright
python -m playwright install chromium
python tests/portfolio.py
```

The tests serve the export locally under its deployment path and exercise the résumé download, project dialogs, keyboard controls and reduced motion. The case studies include interactive examples using sample data. Clip-Max uses a fixed chat baseline and the fitness estimator uses a 70 kg walking example.
