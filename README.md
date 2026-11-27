# Devanand T.B — Developer Portfolio

An editorial, responsive developer portfolio for **Devanand T.B** (Computer Science & Engineering graduate specializing in Artificial Intelligence and Machine Learning), built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React 19** & **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (respecting `prefers-reduced-motion`)
- **React Router v7** (direct SPA navigation to project case studies)
- **Lucide React** & self-hosted `@fontsource` fonts (`Playfair Display`, `Inter`, `IBM Plex Mono`)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation & Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

### Production Build & Preview

```bash
npm run build
npm run preview
```

Production bundles are emitted to `dist/`.

## Project Structure

```
src/
├── components/
│   ├── About.tsx
│   ├── ArchitectureDiagram.tsx
│   ├── Contact.tsx
│   ├── Expertise.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── ProjectPreviewGraphic.tsx
│   ├── SelectedWork.tsx
│   └── icons.tsx
├── data/
│   ├── expertise.ts
│   ├── personal.ts
│   ├── projects.ts
│   └── types.ts
├── hooks/
│   ├── useInView.ts
│   └── useTheme.ts
├── pages/
│   ├── HomePage.tsx
│   └── ProjectPage.tsx
├── App.tsx
├── index.css
└── main.tsx
```

## Updating Content & Adding Approved Assets

All content lives in `src/data/`:

- `src/data/personal.ts` — bio, education, contact links, `profilePhotoUrl`, and `resumeUrl`
- `src/data/projects.ts` — repository-verified case studies and technical architecture pipelines
- `src/data/expertise.ts` — categorized technical skills

### Adding Profile Photograph & Resume

1. Place your optimized portrait image (e.g., `profile-photo.webp`) in `public/` and set `profilePhotoUrl: '/profile-photo.webp'` in `src/data/personal.ts`.
2. Place your approved resume PDF in `public/` and set `resumeUrl: '/resume.pdf'` in `src/data/personal.ts` to enable the navigation download link.

## Deployment (Vercel)

Configured via `vercel.json` with SPA rewrites so direct links to `/projects/:id` work cleanly:

1. Push to `https://github.com/devanandtb1-max/portfolio_main`.
2. Import the repository in Vercel using the **Vite** preset (`npm run build`, output directory `dist`).
