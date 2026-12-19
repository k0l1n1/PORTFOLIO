# Kolin Biju Kulangara — Portfolio

Cinematic, monochrome single-page portfolio built with Next.js (App Router), React, TypeScript, Tailwind CSS v4 and Framer Motion.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack, static prerendered page)
- **UI:** React 19 function components and hooks, TypeScript strict mode
- **Styling:** Tailwind CSS v4 theme tokens plus component styles in `src/styles/globals.css`
- **Animation:** Framer Motion (`LazyMotion` with the `domAnimation` feature set, honours `prefers-reduced-motion`): hero scroll parallax and fades, word-by-word headings, scroll-linked project and portrait parallax, scroll-drawn timeline lines, a count-up achievement rank and a CSS tools marquee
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

Open http://localhost:3000 in a browser.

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
    animations/             MotionProvider, Reveal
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
- Project buttons link to the public GitHub repositories where they exist. HexGuard / VerifEye, Peakcut and Integrated Mobility System have no public repository yet, so their GitHub buttons open the GitHub profile.
- Bio, education, internship, projects and social links come from the public GitHub, LinkedIn, Instagram and X profiles.
- `IMG_0985.JPG` in the repository root is the original colour photo. `public/portrait.jpg` is the grayscale About photo; `public/portrait-hero.png` is the dark edge-lit side-profile cut-out shown in front of the hero ring light.
