# SEEDS Frontend

**SEEDS — Verified University Showcase & Micro-Funding Platform**

[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-15-0055FF?logo=framer)](https://www.framer.com/motion/)

Frontend web application for **SEEDS**, a verified university project showcase and bite-sized micro-funding platform (starting at 20 THB) built for KMUTT student creators, alumni, and supporters.

This repository is strictly **Frontend-only** and integrates with the separate **NestJS REST API** backend (`https://seeds-backend.onrender.com/docs`). It is organized into **3 isolated zones** (`user/`, `admin/`, `shared/`) so multiple frontend developers can work in parallel with minimal Git merge conflicts.

---

## Table of Contents

- [UI Preview](#ui-preview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Application Routes](#application-routes)
- [Project Structure & Ownership](#project-structure--ownership)
- [Backend & AI Integration](#backend--ai-integration)
- [Security & Quality Standards](#security--quality-standards)
- [Component Documentation](#component-documentation)
- [Git Workflow & Contributing](#git-workflow--contributing)

---

## UI Preview

| Landing Page (`/`) | Explore & 3D Gallery Sphere (`/explore`) |
| :---: | :---: |
| ![SEEDS Landing Page](docs/screenshots/landing-page.jpg) | ![SEEDS Explore Page](docs/screenshots/explore-page.jpg) |

---

## Key Features

- **Landing Page (`/`):** Full-viewport desktop scroll-snap showcase with supporter-focused Impact Simulator (`฿20 / ฿50 / ฿100`), animated 3-step micro-funding flow, 4-discipline interactive student portfolio preview, user-research role cards, and adaptive Apple Liquid Glass navigation.
- **Authentication & Onboarding (`/login`, `/signup`, `/consent`):**
  - Dual-channel login & signup: **KMUTT Student Microsoft SSO (`@kmutt.ac.th`)** and **Supporter Google OAuth / Email & Password**.
  - OTP email verification, interest selection, and mandatory first-time **PDPA Consent Modal** (portal-rendered) for both Students and Supporters with timestamp tracking.
- **Public & Authenticated Explore (`/explore`):**
  - Accessible without logging in (18 curated projects per page interleaved across 4 disciplines for gap-free desktop/tablet grids).
  - Guest actions (Search, Filter, Sort, Pagination `< 1 / 20 >`, Like, Progress, Profile) trigger a clean **Auth Gate Modal** guiding visitors to `/login` or `/signup`.
  - Authenticated members get an interactive responsive **3D Gallery Sphere / Ring** hero showcase, full multi-word search across all metadata fields, category/mode filters, and date/likes sorting.
- **Project Detail Page (`/projects/[slug]`):**
  - Publicly viewable by guests (carousel gallery with left/right arrows + lightbox, embedded YouTube/Vimeo presentation video pinned first, overview, sprint plan, and clickable team members).
  - **Interactive Social Actions:** Persistent Likes, Wishlist bookmarking, Share link copy, and Comments (strict authorship rules — users can only edit or delete their own comments).
  - **Creator Hover Preview (`CreatorHoverCard`):** Hovering any creator or teammate name opens a portal-rendered mini profile card showing their animated banner, portrait, bio, and portfolio stats.
  - **IP-Protection Redaction:** Technical write-up, tools, and progress feed are redacted for guests to prevent idea theft (zero raw text leaked to DOM).
  - **Progress Feed Timeline:** Vertical timeline with date badges above cards, photo-backed sprint updates, lightbox viewer, and owner-only create/edit/delete controls.
- **4-Step Create & Edit Project Wizard (`/projects/create`):**
  - Restricted to **Student** accounts (Supporters see a clean role guard redirecting back to `/explore` or `/supporter/profile`).
  - Auto-resized gallery image upload (up to 10 JPG/PNG ≤ 5MB) with reorder, cover selection, and inline red-bordered error cards for oversized/invalid files.
  - **WYSIWYG Rich Text Editor** supporting headings (`H2`, `H3`, `P`), bold, italic, underline, lists, and safe links with built-in **XSS HTML Sanitization**.
  - **AI IP-Protection Advisor (IP Guard):** Automatically scans descriptions 10 seconds after typing stops, flags exposed secrets or proprietary IP risks, and offers a one-click **AI Safe Rewrite**.
  - **Micro-Funding & Sprint Plan:** Toggleable micro-funding mode linked to per-sprint THB budgets, bilingual **Locale Date Picker** (EN/TH), searchable category-aware teammate role selector (up to 5 members), and live Step 4 preview.
- **Role-Separated Profiles (`/student/profile`, `/supporter/profile`):**
  - **Student Profile (`/student/profile`):** Customizable motion banner color theme, `My Projects` management with admin approval status badges, and isolated Student Settings (Skills & locked KMUTT SSO).
  - **Supporter Profile (`/supporter/profile`):** `Backed Projects` & `Wishlist` management, contribution stats (`Total Contributed`, `Projects Backed`, `Saved`), and isolated Supporter Settings (Supporter Type, Organization, Occupation, City, Banner Color).
  - Legacy `/profile` and `/profile/edit` routes automatically dispatch to the active role's dedicated URL via `ProfileRoleRedirect`.
- **Public Student Portfolio (`/profile/[username]` — Jira PS-12):**
  - Shareable public portfolio page accessible to guests and logged-in users without exposing private student email or ID.
  - Displays custom motion banner, portrait avatar, `Student Creator` badge, academic info, bio, skills, aggregated funding/project/like stats, all published projects, smart `← Back to Project` / `← Back to Explore` link, and one-click `Share Profile`.
- **Bilingual (EN / TH), Responsive & Zero-Flash UX:**
  - Full English and Thai translations across all user pages, fluid viewport layouts (`svh`/`dvh`/`clamp`), and dedicated Next.js `loading.tsx` + client hydration skeletons on every user route so refreshes never flash guest or wrong-role states.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js `16.5.1` (App Router) |
| **UI Library** | React `19.0.0`, TypeScript `5.8.0` |
| **Styling** | Tailwind CSS `v4` (`@tailwindcss/postcss`), custom CSS tokens (`src/styles/design-tokens.ts`) |
| **Animation & Charts** | `framer-motion` `^15.0.3`, `recharts` `^3.11.3` |
| **Linting & Typecheck** | ESLint `9` (`eslint-config-next`), TypeScript `tsc --noEmit` |
| **Backend API** | Separate NestJS REST API (`https://seeds-backend.onrender.com/docs`) |

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.x` (recommended LTS)
- **npm** `>= 10.x`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Halls-09/seed-frontend.git
cd seed-frontend

# 2. Create local environment file
cp .env.example .env.local

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

Configure your local environment in `.env.local` (see [`.env.example`](.env.example)):

| Variable | Default | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | `https://seeds-backend.onrender.com` | Base URL of the NestJS backend API (e.g. `http://localhost:3001` for local backend dev). |
| `NEXT_PUBLIC_USE_MOCK_DATA` | `true` | `"true"` uses local mock datasets & `localStorage` persistence; `"false"` sends live requests to the NestJS API. |

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server on `http://localhost:3000`. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Runs the production server after `npm run build`. |
| `npm run typecheck` | Runs TypeScript static type checking (`tsc --noEmit`). |
| `npm run lint` | Runs ESLint across the repository. |

---

## Application Routes

| Route | Access | Skeleton (`loading.tsx`) | Description |
| --- | --- | :---: | --- |
| `/` | Public | Yes | SEEDS Landing Page (Desktop Scroll-Snap + Impact Simulator) |
| `/explore` | Public (Guest-gated actions) | Yes | Project Explore Feed + Authenticated 3D Sphere/Ring Hero |
| `/projects/[slug]` | Public (IP-protected for guests) | Yes | Project Detail, Gallery, Video, Progress Timeline, Wishlist & Comments |
| `/projects/create` | Verified Student only | Yes | 4-Step Create & Edit Project Wizard (`?edit=<publicId>`) |
| `/student/profile` | Student | Yes | Student Creator Profile, `My Projects` & Student Settings |
| `/supporter/profile` | Supporter | Yes | Supporter Profile, `Backed Projects`, `Wishlist` & Supporter Settings |
| `/profile/[username]` | Public | Yes | Jira PS-12 Public Student Portfolio & Shareable Profile Link |
| `/profile` | Authenticated | Yes | Role-aware redirector → `/student/profile` or `/supporter/profile` |
| `/profile/edit` | Authenticated | Yes | Role-aware redirector → `/student/profile?tab=settings` or `/supporter/profile?tab=settings` |
| `/login` | Public | Yes | Student Microsoft SSO & Supporter Login |
| `/signup` | Public | Yes | Account Registration |
| `/signup/verify-otp` | Onboarding | Yes | 6-Digit Email OTP Verification |
| `/signup/profile-setup` | Onboarding | Yes | Supporter Profile Setup |
| `/signup/interests` | Onboarding | Yes | Discipline Interest Selection + PDPA Consent Trigger |
| `/consent` | Onboarding | Yes | Standalone PDPA Consent Page |
| `/admin` | Admin | — | Admin Frontend Workspace |

---

## Project Structure & Ownership

Full directory guide: [docs/folder-structure.md](docs/folder-structure.md)

```text
src/
├── app/
│   ├── (user)/                       # User-facing App Router pages & loading.tsx skeletons
│   │   ├── (landing)/                # /
│   │   ├── explore/                  # /explore
│   │   ├── login/                    # /login
│   │   ├── signup/                   # /signup, verify-otp, profile-setup, interests
│   │   ├── consent/                  # /consent
│   │   ├── student/profile/          # /student/profile
│   │   ├── supporter/profile/        # /supporter/profile
│   │   ├── profile/                  # /profile, /profile/edit (role redirect), /profile/[username] (PS-12)
│   │   └── projects/                 # /projects/create, /projects/[slug]
│   ├── (admin)/                      # Admin workspace routes (/admin)
│   ├── globals.css                   # Tailwind v4 theme tokens, Glass UI, RichText & motion styles
│   └── layout.tsx                    # Root layout & LINE Seed Sans TH / Google Sans Flex fonts
├── components/
│   ├── shared/                       # Reusable UI primitives (Skeleton, FullFrameImage, RichTextEditor, LocaleDatePicker)
│   ├── user/
│   │   ├── auth/                     # Login, SignUp, OTP, Interests, PDPA Consent modal
│   │   ├── explore/                  # ExplorePageClient, ExploreHeroBanner (3D Sphere/Ring), ExploreProjectCard
│   │   ├── landing/                  # Hero, Impact Metrics, Discipline Showcase, Features, Footer
│   │   ├── shared/                   # AppNavbar, AuthGateModal
│   │   ├── student/                  # Student-only domain components
│   │   │   ├── overview/             # StudentProfileClient, MyProjectCard
│   │   │   ├── setting/              # StudentEditProfileForm
│   │   │   ├── public/               # PublicStudentProfileClient (PS-12), CreatorHoverCard
│   │   │   └── projects/create/      # CreateProjectPageClient, Stepper, Step4Preview, IpProtectionAdvisor, constants
│   │   ├── supporter/                # Supporter-only domain components
│   │   │   ├── overview/             # SupporterProfileClient
│   │   │   └── setting/              # SupporterEditProfileForm
│   │   └── profile/                  # Shared profile & project detail components
│   │       ├── shared/               # ProfileHeaderCard, ProfileTabs, ProfileRoleRedirect
│   │       └── projects/detail/      # ProjectDetailClient, MediaGallery, ProgressFeed, Modals, SidebarCards, Comments
│   └── admin/                        # Admin workspace components
├── services/                         # API & mock data abstraction layer (auth, profile, project, landing, ai-ip-guard)
├── lib/                              # Shared utilities (api-client, user-session, sanitize-html, ip-risk-detector, image-resize, video-embed)
├── i18n/                             # EN / TH translation dictionaries
├── mocks/                            # Structured mock datasets matching NestJS DTOs (incl. public-creators.mock.ts)
├── styles/                           # Figma Design System tokens (design-tokens.ts)
└── types/                            # Strict TypeScript DTOs (no `any`)
```

### Team Zone Ownership

- **User FE:** `src/app/(user)/`, `src/components/user/`, `src/services/user/`, `src/types/user/`, `src/mocks/user/`, `src/i18n/user/`
- **Admin FE:** `src/app/(admin)/`, `src/components/admin/`, `src/services/admin/`, `src/types/admin/`, `src/mocks/admin/`, `src/i18n/admin/`
- **Shared:** `src/components/shared/`, `src/lib/`, `src/styles/`, `src/types/shared.ts`

---

## Backend & AI Integration

All network calls go through `src/lib/api-client.ts` (with built-in in-memory TTL response caching) and domain services under `src/services/user/`.

### Switching from Mock Mode to Live NestJS API

1. Ensure the NestJS backend is running (or use `https://seeds-backend.onrender.com`).
2. Update `.env.local`:
   ```env
   NEXT_PUBLIC_API_BASE_URL=https://seeds-backend.onrender.com
   NEXT_PUBLIC_USE_MOCK_DATA=false
   ```
3. Restart `npm run dev`.

### AI IP-Guard Endpoint Contract (`POST /ai/ip-guard`)

The frontend service [`src/services/user/ai-ip-guard.service.ts`](src/services/user/ai-ip-guard.service.ts) is ready for plug-and-play LLM integration. When `NEXT_PUBLIC_USE_MOCK_DATA=false`, it sends:

```json
POST /ai/ip-guard
{
  "text": "Project description plain text...",
  "locale": "TH"
}
```

And expects:

```json
{
  "riskLevel": "safe | low | medium | high",
  "findings": [
    {
      "id": "credentials-secret",
      "severity": "high",
      "title": "Risk title",
      "matchedHint": "api_key",
      "suggestion": "Actionable advice"
    }
  ],
  "rewrittenSafeText": "Safe rewritten text or null when safe"
}
```

---

## Security & Quality Standards

- **XSS Prevention (`src/lib/sanitize-html.ts`):** Strict allowlist HTML sanitizer strips `<script>`, `<iframe>`, `<svg>`, `on*` handlers, and `javascript:`/`data:` URLs on paste, save, and render.
- **Idea-Theft Protection:** Unauthenticated guests on `/projects/[slug]` cannot read full technical descriptions, tools, or devlog feeds — redacted decorative placeholders are rendered without leaking real text into the DOM.
- **Strict Ownership Enforcement:** Edit/delete project actions require authenticated ownership (`!publicCatalog && creatorName === currentUser`), and comment edit/delete is restricted strictly to the comment author.
- **Performance:** Client-side image validation & auto-resizing (≤ 5MB), YouTube/Vimeo facade lazy-loading, and in-memory TTL API caching.

---

## Component Documentation

Detailed guides for each module live in `docs/`:

- [Folder Structure & Team Ownership](docs/folder-structure.md)
- [Landing Page Components](docs/components/user/landing-page.md)
- [Login Page Components](docs/components/user/login-page.md)
- [Sign Up Page Components](docs/components/user/signup-page.md)
- [PDPA Consent Components](docs/components/user/pdpa-consent-page.md)
- [Profile Page Components](docs/components/user/profile-page.md)
- [Create Project Wizard Components](docs/components/user/create-project-page.md)
- [Explore & Project Detail Components](docs/components/user/explore-and-project-detail.md)
- [Rich Text Editor & AI IP-Guard Guide](docs/components/shared/rich-text-editor.md)
- [Admin Workspace Guide](docs/components/admin/README.md)

---

## Git Workflow & Contributing

1. Branch from `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/<short-feature-name>
   ```
2. Run typecheck before committing:
   ```bash
   npx next typegen && npm run typecheck
   ```
3. Follow **Conventional Commits** (`feat(...)`, `fix(...)`, `refactor(...)`, `docs(...)`).
4. Open a Pull Request targeting `develop` with a brief summary and screenshots for UI changes.
