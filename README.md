# Linktree Clone

A responsive landing page clone of [Linktree](https://linktr.ee) built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- **Floating Responsive Navbar** — Sticky pill header with brand wordmark, desktop navigation links, Log in / Sign up actions, and a zero-JS mobile/tablet menu drawer (`<details>` / `<summary>`).
- **Hero Section** — Bold Linktree-style hero with a username claim form (`linktr.ee/yourname`) that submits to `/generate?handle=...` and stacked preview illustrations.
- **Feature Showcase** — Full-width color-blocked sections highlighting customization, sharing, and audience analytics with consistent fixed desktop heights (`lg:h-200`) and fluid mobile layouts.
- **Creator Marquee** — Seamless, full-viewport-width infinite horizontal marquee showcasing creator and brand cards (GPU-accelerated CSS animation).
- **Bento Grid & Social Proof** — Responsive 3-card feature bento grid, *As featured in* press logo grid, and a creator testimonial block.
- **Interactive FAQ Accordion** — 8 questions built with accessible, zero-JS native HTML `<details>` and `<summary>` elements with rotating chevron indicators.
- **Custom Footer** — Deep purple CTA section with decorative SVG artwork, a 4-column link card (Company, Community, Support, Trust & Legal), App Store / Google Play badges, social icon buttons, and the Acknowledgement of Country.
- **Local Fonts** — Bundled `LinkSans`, `Poppins ExtraBold`, and `Anybody` variable fonts loaded via `next/font/local`.
- **Custom SVG Favicon** — Branded icon served automatically via the Next.js App Router (`app/icon.svg`).

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/turbopack`)
- ESLint 10 (`eslint-config-next`)

## Project Structure

```text
Linktree_clone/
├── app/
│   ├── fonts/          # Local font files (LinkSans, Poppins, Anybody)
│   ├── login/          # Placeholder login route
│   ├── globals.css     # Tailwind import, font CSS variables, marquee animation
│   ├── icon.svg        # App favicon (auto-injected by Next.js)
│   ├── layout.tsx      # Root layout, metadata, local font setup, Navbar
│   └── page.tsx        # Homepage (Server Component)
├── components/
│   ├── Footer.tsx      # Footer Server Component
│   └── Navbar.tsx      # Floating Navbar Client Component
└── public/             # Images, creator cards, press logos, and SVG illustrations
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the project |

## Current Status

This project currently focuses on the homepage UI and responsive layout. Linked routes such as `/generate`, `/signup`, and `/login` (`app/login/page.tsx` is currently empty) are not yet implemented.
