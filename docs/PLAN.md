# Implementation Plan

Each phase is scoped to one prompt. Complete phases in order — each depends on the ones before it.

---

## Phase 1: Foundation
**Set up global styles, fonts, color tokens, theme provider, and layout shell.**

Depends on: Nothing (scaffold already exists)

### What gets built
- `app/globals.css` — rewrite with Tailwind v4 directives, CSS custom properties for color tokens (dark + light), transition-colors on html
- `app/layout.tsx` — rewrite with font loading (Space Grotesk via `next/font/google`), `ThemeProvider` from next-themes wrapping children, `TooltipProvider`, html lang and suppressHydrationWarning
- `components/layout/section.tsx` — reusable section wrapper (max-w-6xl, responsive padding)
- `app/page.tsx` — minimal placeholder using Section to confirm layout works
- Create route directories with placeholder pages: `app/projects/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`

### Verify
- `npm run dev` — site loads at localhost:3000
- Dark background by default, correct font rendering
- All 4 routes (`/`, `/projects`, `/about`, `/contact`) render without errors
- Inspect CSS variables in devtools — color tokens present for both themes

---

## Phase 2: Content Data
**Create all static data files with real content from docs/content.md.**

Depends on: Phase 1

### What gets built
- `lib/config.ts` — siteConfig object: name, displayName, role, company, location, available, tagline, bio paragraphs, interests, email, resumeUrl, socials, navLinks
- `lib/projects.ts` — Project type + 4 project entries with real titles, descriptions, tags, image paths, accent colors, links, NDA flags, featured flags
- `lib/experience.ts` — Experience type + 3 entries (Vymo, IDS, Rural Development Fellow)
- `lib/gallery.ts` — GalleryImage type + placeholder entries (real alt text, placeholder dimensions — images will be added later)
- Create image directories: `public/images/projects/`, `public/images/gallery/`
- Add placeholder images (solid color PNGs or use Next.js Image with fallback) so components render without broken images

### Verify
- Import each data file in a page and render raw JSON — all content displays correctly
- No TypeScript errors
- `npm run build` succeeds

---

## Phase 3: Shared Components
**Build the reusable components that every page needs.**

Depends on: Phase 1, Phase 2

### What gets built
- `components/theme-toggle.tsx` — dark/light switch using next-themes useTheme(), sun/moon icons, client component
- `components/availability-badge.tsx` — Badge with pulsing green dot + "Available for Work"
- `components/tag.tsx` — thin wrapper around Badge for project tags
- `components/social-icon.tsx` — icon link component for all 5 platforms (LinkedIn, Email, Twitter, Dribbble, Instagram), uses Button icon variant + Tooltip
- `components/layout/navbar.tsx` — sticky nav with name/logo linking home, nav links from config, ThemeToggle, active route highlighting via usePathname(), mobile hamburger menu (slide-out drawer)
- `components/layout/footer.tsx` — "Let's build something together :)" heading, social icons row, resume link, back-to-top button, Separator
- Update `app/layout.tsx` — add Navbar and Footer wrapping all pages

### Verify
- Nav renders on all pages with correct links
- Clicking nav links navigates between routes
- Theme toggle switches dark/light mode and persists on reload
- Footer renders with all social links, email opens mailto, resume opens in new tab
- Mobile: hamburger menu opens and closes, nav links work

---

## Phase 4a: Home Page (Hero)
**Build the hero card and home page layout.**

Depends on: Phase 3

### What gets built
- `components/hero-card.tsx` — Card containing: greeting line, large name heading, role + company with link, tagline paragraph, AvailabilityBadge, Email + LinkedIn buttons, profile image (Next.js Image)
- `app/page.tsx` — rewrite to render HeroCard + 2 featured ProjectCards (from Phase 4b) as a preview + "View all projects" link. For now, render HeroCard only with a placeholder for projects section.

### Verify
- Home page shows hero with real content (name, role, tagline, photo)
- Availability badge pulses
- Email and LinkedIn buttons link correctly
- Profile image renders (or placeholder with correct aspect ratio)
- Layout looks correct on desktop — text left, image right (or card-based layout per PRD)

---

## Phase 4b: Projects Page
**Build project cards and the projects page.**

Depends on: Phase 2, Phase 3

### What gets built
- `components/project-card.tsx` — Card with cover image, title, description, tags (using Tag component), accent color border/background, external link button or NDA lock badge. Hover states (scale, shadow) via Tailwind for now (Framer Motion in Phase 5).
- `app/projects/page.tsx` — Section heading "Projects" + 2-column grid of all 4 ProjectCards
- Update `app/page.tsx` — add 2 featured project cards below HeroCard with "View all projects" link to `/projects`

### Verify
- `/projects` shows all 4 project cards in a 2-column grid
- Each card shows correct title, description, tags, image
- NDA projects show lock icon / "Contact for details" instead of external link
- Cards with links open case studies in new tab
- Home page shows 2 featured cards + link to /projects
- Each card has its own accent color visible

---

## Phase 4c: About Page
**Build the about card, experience list, and gallery grid.**

Depends on: Phase 2, Phase 3

### What gets built
- `components/about-card.tsx` — Card with bio paragraphs, personal photo, interests list, experience background (Rural Dev Fellow mention)
- `components/gallery-grid.tsx` — responsive grid (2 cols mobile, 3 tablet, 3-4 desktop) of images with hover zoom via Tailwind. Links to Dribbble and Instagram at bottom.
- `app/about/page.tsx` — AboutCard + experience timeline (simple list from experience.ts) + GalleryGrid section

### Verify
- `/about` renders bio with real text, personal photo, interests
- Experience entries display with company, role, type
- Gallery grid renders with placeholder images in correct responsive columns
- Dribbble and Instagram links work

---

## Phase 4d: Contact Page
**Build the contact page.**

Depends on: Phase 3

### What gets built
- `components/contact-section.tsx` — large heading "Let's build something together :)", prominent email CTA button, social icons grid (all 5 platforms), resume download button
- `app/contact/page.tsx` — ContactSection centered on page

### Verify
- `/contact` renders with heading, email button, all social links, resume button
- Email button opens mailto
- All social links open in new tabs
- Resume opens Google Drive link in new tab

---

## Phase 5: Animations
**Add Framer Motion animations throughout the site.**

Depends on: Phase 4a, 4b, 4c, 4d

### What gets built
- `components/animated-reveal.tsx` — scroll-triggered wrapper using motion.div + useInView (once: true, margin: "-100px"), configurable direction and delay
- `components/layout/page-transition.tsx` — AnimatePresence wrapper for route transitions (fade + slide up enter, fade exit)
- Update `app/layout.tsx` — wrap children with PageTransition
- Update `components/hero-card.tsx` — staggered entrance: name → tagline → buttons → image (80ms delay between)
- Update `components/project-card.tsx` — hover: scale 1.02, shadow increase, image zoom 1.05 (overflow hidden). Scroll: stagger 100ms between cards
- Update `components/gallery-grid.tsx` — cascade stagger on scroll (50ms per item, scale from 0.9)
- Update `components/theme-toggle.tsx` — animated icon rotation/morph (300ms)
- Update `components/layout/navbar.tsx` — active link indicator with motion.div layoutId
- Add reduced motion support: useReducedMotion() check, instant resolve when true
- Wrap AnimatedReveal around sections in all pages

### Verify
- Hero elements stagger in on page load
- Scrolling down reveals sections with fade+slide animations
- Project cards animate on hover (scale, shadow, image zoom)
- Gallery images cascade in on scroll
- Theme toggle icon animates between sun/moon
- Nav active indicator slides between links
- Page transitions animate between routes
- Set `prefers-reduced-motion: reduce` in browser — all animations are instant/disabled
- No animation exceeds 400ms

---

## Phase 6: Responsive Polish
**Test and fix all breakpoints. Ensure mobile and tablet feel intentional.**

Depends on: Phase 5

### What gets built
- No new files — this is a review and fix pass
- Test at 375px (iPhone SE), 390px (iPhone 14), 768px (iPad), 1024px, 1280px
- Fix: navbar mobile drawer interactions, hamburger icon toggle
- Fix: hero card stacking (text above image on mobile)
- Fix: project cards single-column on mobile, 2-column on tablet+
- Fix: gallery grid 2 cols mobile, 3 cols tablet, 3-4 cols desktop
- Fix: typography scaling — headings ~70% on mobile
- Fix: page padding (px-4 mobile, px-8 tablet+)
- Fix: contact social icons wrapping on small screens
- Fix: touch targets are at least 44px on mobile
- Fix: no horizontal scroll at any breakpoint

### Verify
- Open Chrome DevTools responsive mode
- Check every page at each breakpoint listed above
- No overflow, no broken layouts, no text collisions
- Mobile nav opens/closes cleanly, all links accessible
- All interactive elements have adequate touch targets
- Text is readable at every size without zooming

---

## Phase 7: Final Polish
**Metadata, favicon, OG image, and final tweaks.**

Depends on: Phase 6

### What gets built
- `app/layout.tsx` — add metadata export: title "Tanvi Sharma — Product Designer", description from tagline, openGraph fields (title, description, image, url), twitter card meta
- `public/og-image.png` — create or add OG image (1200x630)
- `app/favicon.ico` — replace default Next.js favicon
- Review all pages for: consistent spacing, orphaned text, missing hover states, color contrast (WCAG AA)
- Check that `npm run build` produces no warnings
- Verify static export works if deploying to Vercel/Netlify

### Verify
- Page title shows "Tanvi Sharma — Product Designer" in browser tab
- Favicon renders in browser tab
- Share a page URL in a messaging app — OG image and description preview correctly
- `npm run build` succeeds with no errors or warnings
- Lighthouse accessibility score >= 90
- All links work, no 404s, no console errors
