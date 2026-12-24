# Explore & Public Project Detail Components Guide (PS-11)

This guide documents the public **Explore** feed (`/explore`) and **Project Detail** (`/projects/[slug]`) components built for **Jira PS-11** (*Public Guest Project Viewing*).

## Routes

- **`/explore`** (`src/app/(user)/explore/page.tsx` + `loading.tsx`)
  - Displays 20+ curated KMUTT student projects (`PUBLIC_PROJECTS_MOCK` merged with locally created projects via `projectService.getPublicProjects()`).
  - Accessible without logging in.
  - Guests can browse all cards and open any `/projects/[slug]` detail page freely.
  - Attempting to use **Search**, **Category/Mode Filter**, **Sort**, or **Like** while logged out opens `AuthGateModal` prompting them to `/login` or `/signup`.
  - Logged-in users (`seeds_access_token` present) can search, filter, sort, and like projects live.

- **`/projects/[slug]`** (`src/app/(user)/projects/[slug]/page.tsx` + `loading.tsx`)
  - Accessible without logging in (PS-11 AC #1).
  - Supports **Guest vs. Owner** rendering:
    - **Guests / Non-owners:** See `← Back to Explore`, `Share` button, full gallery + embedded presentation video, description, tools, sprint plan, progress feed, project team (Owner + approved teammates), and comments. Owner-only controls (`Edit Project`, `Delete Project`, `+ Post Update`, `Pending Admin Approval`) are hidden. Clicking **Like**, **Comment**, or **Support** opens `AuthGateModal`.
    - **Project Owners:** See `← Back to Profile`, `Edit Project`, `Delete Project`, `+ Post Update`, and pending teammate invite status.

## Key Components & Utilities

| File | Responsibility |
| --- | --- |
| `src/components/user/explore/ExplorePageClient.tsx` | Responsive Explore grid (1/2/3 columns), Search/Filter/Sort bar, EN/TH support, Guest Auth Gate hooks. |
| `src/components/user/shared/AuthGateModal.tsx` | Reusable centered modal prompting unauthenticated visitors to `/login` or `/signup` with contextual messaging (`search`, `filter`, `interact`, `comment`, `support`). |
| `src/components/user/profile/projects/ProjectDetailClient.tsx` | Project Detail page with full-frame (`object-contain`) photo gallery, full-screen image lightbox, embedded YouTube/Vimeo presentation video player, progress feed, and comments. |
| `src/components/user/profile/projects/ProjectSidebarCards.tsx` | Sticky sidebar displaying Funding Status (+ Support CTA for visitors), Sprint Plan, Project Team (Owner + approved teammates), and Evidence Links. |
| `src/components/user/profile/projects/ProjectCommentsSection.tsx` | Comment list & composer with strict own-comment-only edit/delete and guest Auth Gate support. |
| `src/lib/video-embed.ts` | `parseVideoEmbedUrl()` safely parses YouTube (`watch`, `youtu.be`, `shorts`, `embed`) and Vimeo URLs into privacy-enhanced iframe embed URLs. |
| `src/mocks/user/projects-public.mock.ts` | 20 curated student projects across Science/Tech, Art/Design, Film/Animation, and Game Development. |
