# Vishwas Gour — Portfolio

A modern, recruiter-friendly personal portfolio built with React + Vite, populated
entirely from `src/data/resumeData.js` (sourced from the attached resume).

## Stack

React 19 · Vite · Framer Motion · React Icons · React Helmet Async

## Getting started

```bash
npm install
npm run dev       # local dev server, http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

Deploys as-is to Vercel or Netlify (static `dist/` output, no server required).

## Editing content

Everything text-based — name, summary, skills, experience, projects, education,
certifications, coding profiles, achievements, and social links — lives in one file:

```
src/data/resumeData.js
```

Update that file and every section on the site updates automatically.

## Replacing placeholders

- **Resume download**: `public/resume.pdf` already contains the resume you provided.
  Replace this file to update what the "Download Resume" button serves.
- **Profile photo**: the hero currently shows a "VG" initials avatar
  (`src/sections/Hero.jsx`, `.hero__avatar`). Drop a real headshot into `public/`
  (e.g. `public/profile.jpg`) and swap the avatar markup for an `<img>` tag when
  you have one.
- **Project links**: `resumeData.js` uses each project's live URL for the
  "Live Demo" button and your GitHub profile URL for the "GitHub" button (the
  resume didn't list per-project repo URLs — add a `repo` field per project in
  `resumeData.js` and wire it up in `src/sections/Projects.jsx` for per-project
  repo links instead).
- **Contact form**: currently client-side-only (no email is actually sent). Wire
  it to EmailJS, Formspree, or your own API inside `handleSubmit` in
  `src/sections/Contact.jsx`.
- **Social URLs**: `profile.socials` in `resumeData.js` has placeholder GitHub/
  LinkedIn/Portfolio URLs — update with your real profile links.

## Structure

```
src/
├── assets/          (empty — drop real images here if you add any)
├── components/      Navbar, Footer, EditorPanel (hero signature element), Counter
├── sections/        One file + one CSS file per page section
├── data/            resumeData.js — single source of truth
├── hooks/           useTheme (dark mode), useActiveSection (nav scroll-spy)
├── styles/          global.css — design tokens, resets, shared utility classes
├── App.jsx
└── main.jsx
```

## Design notes

- Color tokens follow the brief exactly: primary `#2563EB`, secondary `#1E40AF`,
  accent `#3B82F6`, with a light/off-white surface and a full dark-mode palette
  (toggle in the navbar, persisted to `localStorage`).
- Typography: Space Grotesk (headings), Inter (body), JetBrains Mono (tags, code,
  timestamps) — leaning into a "developer tools" identity rather than a generic
  portfolio look.
- The hero's signature element is a self-typing code-editor panel rendering your
  profile as JSON, instead of a stock photo or generic gradient blob.
- Motion is restrained throughout: fade/slide-up on scroll, scale-on-hover, and a
  count-up on the achievement stats — no infinite loops, parallax, or spin effects.
- Fully keyboard-navigable with visible focus states, semantic headings, and
  `prefers-reduced-motion` support.

## Known gaps to be aware of

- No real photography is included — project cards use a designed gradient
  placeholder instead of a screenshot, and the hero uses an initials avatar
  instead of a photo, since none were provided. Swap in real images anytime.
- I couldn't render a screenshot in this sandbox (network restrictions blocked
  the headless-browser download), so give `npm run dev` a look before deploying,
  especially at tablet widths.
