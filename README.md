# SEEDS Frontend (Next.js App Router)

Frontend repository for **SEEDS — Verified University Showcase & Micro-Funding Platform** (separate from the NestJS Backend repository).

Structured into **3 clear zones** so **User Frontend** and **Admin Frontend** teammates can work in parallel with minimal Git merge conflicts.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + Figma Design System Tokens (`src/styles/design-tokens.ts`)
- **Backend Integration:** Separate NestJS REST API configured via `NEXT_PUBLIC_API_BASE_URL`

## Getting Started

```bash
cp .env.example .env.local
npm install
npm run dev
```

- User Landing Page: [http://localhost:3000](http://localhost:3000)
- User Login Page: [http://localhost:3000/login](http://localhost:3000/login)
- User Sign Up Page: [http://localhost:3000/signup](http://localhost:3000/signup)
- Admin Workspace: [http://localhost:3000/admin](http://localhost:3000/admin)

## Team Folder Ownership

See full folder map in [docs/folder-structure.md](docs/folder-structure.md):

- **User FE (`user/`):** `src/app/(user)/`, `src/components/user/`, `src/services/user/`, `src/types/user/`, `src/mocks/user/`, `src/i18n/user/`
- **Admin FE (`admin/`):** `src/app/(admin)/`, `src/components/admin/`, `src/services/admin/`, `src/types/admin/`, `src/mocks/admin/`, `src/i18n/admin/`
- **Shared (`shared/`):** `src/components/shared/`, `src/types/shared.ts`, `src/lib/api-client.ts`, `src/styles/design-tokens.ts`

## Component Guides

- [Landing Page Components](docs/components/user/landing-page.md)
- [Login Page Components](docs/components/user/login-page.md)
- [Sign Up Page Components](docs/components/user/signup-page.md)
- [Admin Workspace Guide](docs/components/admin/README.md)

## Connecting to the Separate Backend Repo (NestJS)

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_API_BASE_URL` to the NestJS server URL (e.g. `http://localhost:3001/api/v1`).
3. Set `NEXT_PUBLIC_USE_MOCK_DATA=false`.
