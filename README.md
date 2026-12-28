# Linktree Clone

A responsive [Linktree](https://linktr.ee) clone built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **MongoDB**.

## Features

- **Floating Responsive Navbar** — Sticky pill header with brand wordmark, desktop navigation links, Log in / Sign up actions, and a zero-JS mobile/tablet menu drawer (`<details>` / `<summary>`).
- **Hero Section** — Bold Linktree-style hero with a username claim form (`linktr.ee/yourname`) that submits to `/generate?handle=...` and stacked preview illustrations.
- **Generated Creator Profiles** — Reserve an immutable handle (`3–30` characters), add up to `20` account links, and publish them at `/<handle>`.
- **Email/Username Authentication** — Register with a salted `scrypt` password hash; login opens the public profile, where authenticated owners can edit links or log out using an `httpOnly` edit token cookie.
- **Feature Showcase** — Full-width color-blocked sections highlighting customization, sharing, and audience analytics with fixed desktop heights (`lg:h-200`) and fluid mobile layouts.
- **Creator Marquee** — Seamless, full-viewport-width infinite horizontal marquee showcasing creator and brand cards (GPU-accelerated CSS animation).
- **Bento Grid & Social Proof** — Responsive 3-card feature bento grid, *As featured in* press logo grid, and a creator testimonial block.
- **Custom Footer** — Deep purple CTA section with decorative SVG artwork, a 4-column link card (Company, Community, Support, Trust & Legal), App Store / Google Play badges, social icon buttons, and the Acknowledgement of Country.
- **Local Fonts** — Bundled `LinkSans`, `Poppins ExtraBold`, and `Anybody` variable fonts loaded via `next/font/local`.
- **Custom SVG Favicon** — Branded icon served automatically via the Next.js App Router (`app/icon.svg`).

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/turbopack`)
- [MongoDB](https://www.mongodb.com/) (`mongodb` driver)
- ESLint 10 (`eslint-config-next`)

## Project Structure

```text
Linktree_clone/
├── app/
│   ├── [handle]/       # Dynamic public creator profile page
│   ├── api/
│   │   ├── add/        # POST: create account and reserve handle
│   │   ├── links/      # GET/POST: load and update authenticated profile links
│   │   │   └── logout/ # POST: revoke the edit session
│   │   └── login/      # POST: verify credentials and rotate edit token cookie
│   ├── fonts/          # Local font files (LinkSans, Poppins, Anybody)
│   ├── generate/       # Signup and link editor route
│   ├── login/          # Email/username login route
│   ├── globals.css     # Tailwind import, font CSS variables, marquee animation
│   ├── icon.svg        # App favicon (auto-injected by Next.js)
│   ├── layout.tsx      # Root layout, metadata, local fonts, Navbar, Footer
│   └── page.tsx        # Homepage (Server Component)
├── components/
│   ├── AuthIcons.tsx       # Shared Google, Apple, and password toggle icons
│   ├── Footer.tsx          # Footer Client Component (hidden on /generate, /login)
│   ├── GenerateSignup.tsx  # Signup flow and authenticated link editor UI
│   ├── LinktreeLogo.tsx    # Shared Linktree wordmark SVG
│   ├── LoginForm.tsx       # Login form UI
│   ├── Navbar.tsx          # Floating Navbar Client Component (shown on /)
│   └── ProfileActions.tsx  # Authenticated profile edit and logout controls
├── lib/
│   ├── auth.ts         # Edit token generation, verification, and cookie helper
│   ├── mongodb.ts      # Shared MongoDB client promise
│   ├── logout.ts       # Shared client-side logout request
│   ├── password.ts     # scrypt password hashing and verification
│   └── validation.ts   # Shared handle, email, password, and link validators
└── public/             # Images, creator cards, press logos, and SVG illustrations
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Add `MONGODB_URI` to `.env.local` in the project root.

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the project |

## Current Status

The homepage, creator profiles, signup/link editor, and email/username authentication are implemented. Social sign-in (Google/Apple) and password/username recovery remain placeholders.
