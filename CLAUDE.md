# CLAUDE.md

## Project
Portfolio website for Tanvi Sharma, Product Designer. See [docs/PRD.md](docs/PRD.md) and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Stack
- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- shadcn/ui
- Framer Motion
- next-themes

## Structure
- `app/` — pages and root layout (routes: `/`, `/projects`, `/about`, `/contact`)
- `components/` — custom components (`layout/`, page components, shared components)
- `components/ui/` — shadcn/ui primitives (button, badge, card, separator, tooltip, toggle)
- `lib/` — content data files (`config.ts`, `projects.ts`, `experience.ts`, `gallery.ts`, `utils.ts`)
- `public/images/` — project thumbnails, profile photo, gallery images
- `public/fonts/` — self-hosted typeface files

## Conventions
- Use shadcn/ui components wherever possible — don't rebuild primitives
- Use Tailwind utility classes only — no custom CSS files beyond globals.css
- Use Framer Motion for all animations (scroll reveals, hovers, page transitions, theme toggle)
- All content comes from `lib/` data files — no hardcoded strings in components
- All real content is sourced from `docs/content.md` — no placeholder text
- Mobile-first responsive design (breakpoints: sm 640px, md 768px, lg 1024px, xl 1280px)
- Follow Next.js App Router conventions (server components by default, "use client" only when needed)
- Dark mode is the default theme; light mode via toggle. Both must look intentional
- Animations complete in under 400ms. Respect `prefers-reduced-motion`
- Do not output code diffs or large code blocks in text responses — briefly describe what changed

## Docs
- `docs/content.md` — all sourced content (bio, projects, links, social)
- `docs/PRD.md` — product requirements and design direction
- `docs/ARCHITECTURE.md` — technical architecture, components, animation plan
- `docs/PLAN.md` — phased implementation plan
