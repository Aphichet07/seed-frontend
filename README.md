# SEEDS Frontend (Next.js App Router)

Frontend application for **SEEDS — Verified University Showcase & Micro-Funding Platform**, structured with modular components and a clean API/Service layer ready to connect to a **NestJS** backend.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Backend Integration Ready:** NestJS REST API (`src/lib/api-client.ts`, `src/services/`, `src/types/`)

## Getting Started

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the Landing Page.

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                    # Server Component fetching initial landing data
├── components/
│   └── landing/
│       ├── LandingNavbar.tsx       # Sticky iOS-style frosted glass navbar + mobile menu
│       ├── HeroSection.tsx         # Verified badge, headline, investor pitch, CTAs & scroll cue
│       ├── HeroPreviewCard.tsx     # Tilted gradient creator preview card + trust pills
│       ├── ImpactMetricsSection.tsx # Animated supporter impact metrics bar
│       ├── TalentShowcaseSection.tsx  # Interactive discipline selector + category colors
│       ├── PortfolioPreviewCard.tsx   # Creator profile, stats, tabs, bento gallery
│       ├── ActiveProjectTierCard.tsx  # Reusable micro-funding progress card
│       ├── FeaturesSection.tsx     # Dark "Designed from User Research" role cards
│       ├── LandingFooter.tsx       # Responsive dark footer with navigation links
│       ├── RevealOnScroll.tsx      # IntersectionObserver scroll reveal animation
│       ├── AnimatedCounter.tsx     # Smooth count-up animation for impact metrics
│       └── LandingPageClient.tsx   # Client state + EN/TH locale orchestrator
├── i18n/
│   └── landing.translations.ts     # Full EN / TH translations dictionary
├── styles/
│   └── design-tokens.ts            # Figma Design System tokens (Primary/Secondary/Action/Status/Category)
├── lib/
│   └── api-client.ts               # Typed fetch wrapper for NestJS REST API
├── mocks/
│   └── landing.mock.ts             # Mock data matching Figma prototype
├── services/
│   └── landing.service.ts          # Switchable mock / live NestJS service layer
└── types/
    └── landing.ts                  # Shared DTOs aligned with NestJS responses
```

## Connecting to NestJS Backend

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_API_BASE_URL` to your NestJS server (e.g. `http://localhost:3001/api/v1`).
3. Set `NEXT_PUBLIC_USE_MOCK_DATA=false`.
4. Implement the endpoints defined in `src/services/landing.service.ts`:
   - `GET /api/v1/landing` → returns `LandingPageDataDto` (or `{ statusCode, data: LandingPageDataDto }`)
   - `GET /api/v1/landing/showcase/:disciplineId` → returns `ShowcasePortfolioDto`
