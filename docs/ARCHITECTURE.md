# Architecture Document: Tanvi Sharma Portfolio

---

## Tech Stack

| Technology | Why |
|---|---|
| **Next.js 15 (App Router)** | File-based routing, static export for fast hosting, React Server Components for performance |
| **React 19** | Component model, hooks, comes with Next.js 15 |
| **TypeScript** | Type safety for content data structures and component props |
| **Tailwind CSS v4** | Utility-first styling, built-in dark mode support, fast iteration |
| **shadcn/ui** | Pre-built accessible components (Card, Badge, Button, etc.) that we own and customize |
| **Framer Motion** | Scroll-triggered reveals, page transitions, hover animations, theme toggle transitions |
| **next-themes** | Dark/light mode toggle with system detection and persistence |

---

## Project Structure

```
tanvi-portfolio/
├── public/
│   ├── images/
│   │   ├── profile.jpeg
│   │   ├── nandi.jpeg
│   │   ├── projects/
│   │   │   ├── vymo-dashboard.png
│   │   │   ├── avalon-polls.png
│   │   │   ├── newbits.png
│   │   │   └── dr-warrier.png
│   │   └── gallery/
│   │       ├── dribbble-01.png
│   │       ├── dribbble-02.png
│   │       └── ...
│   ├── fonts/
│   │   └── SpaceGrotesk-Variable.woff2
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout: fonts, theme provider, navbar, footer
│   │   ├── page.tsx                # Home page: hero + featured projects preview
│   │   ├── projects/
│   │   │   └── page.tsx            # All projects page
│   │   ├── about/
│   │   │   └── page.tsx            # About + gallery page
│   │   └── contact/
│   │       └── page.tsx            # Contact page
│   ├── components/
│   │   ├── layout/
│   │   │   ├── navbar.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── section.tsx
│   │   │   └── page-transition.tsx
│   │   ├── hero-card.tsx
│   │   ├── project-card.tsx
│   │   ├── about-card.tsx
│   │   ├── gallery-grid.tsx
│   │   ├── contact-section.tsx
│   │   ├── theme-toggle.tsx
│   │   ├── tag.tsx
│   │   ├── social-icon.tsx
│   │   ├── animated-reveal.tsx
│   │   └── availability-badge.tsx
│   │   └── ui/                     # shadcn/ui components (auto-generated)
│   │       ├── button.tsx
│   │       ├── badge.tsx
│   │       ├── card.tsx
│   │       ├── separator.tsx
│   │       ├── tooltip.tsx
│   │       └── toggle.tsx
│   ├── lib/
│   │   ├── config.ts               # Site-wide config: name, role, bio, nav links, social links
│   │   ├── projects.ts             # Project entries with types
│   │   ├── experience.ts           # Work history entries
│   │   ├── gallery.ts              # Gallery image list with metadata
│   │   └── utils.ts                # cn() helper (shadcn default)
│   ├── hooks/
│   │   └── use-active-section.ts   # Intersection Observer for nav active state
│   └── styles/
│       └── globals.css             # Tailwind directives, CSS custom properties, theme tokens
├── docs/
│   ├── content.md
│   ├── PRD.md
│   └── ARCHITECTURE.md
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── components.json                 # shadcn/ui config
```

---

## Pages & Routing

| Route | Page | Content |
|---|---|---|
| `/` | Home | Hero card (name, role, tagline, availability, photo, quick links) + 2 featured project cards as a teaser with a "View all projects" link |
| `/projects` | Projects | Section heading + all 4 project cards in a 2-column grid |
| `/about` | About | About card (bio, photo, interests) + experience timeline + gallery grid |
| `/contact` | Contact | Contact heading, email CTA, social links grid, resume download button |

### Routing behavior
- All routes use the App Router file convention (`app/[route]/page.tsx`)
- Shared `layout.tsx` wraps every page with Navbar and Footer
- Page transitions animated via Framer Motion `PageTransition` wrapper
- Resume link in nav opens external Google Drive URL in a new tab (not a route)

---

## Component Breakdown

### Layout Components

#### `Navbar`
Sticky top navigation with smooth page links and theme toggle.
| Prop | Type | Description |
|---|---|---|
| — | — | No props. Reads nav links from `config.ts` and current route from `usePathname()` |

Uses: `Button` (nav links), `ThemeToggle`, `Separator`

#### `Footer`
Site-wide footer with contact CTA and social links.
| Prop | Type | Description |
|---|---|---|
| — | — | No props. Reads social links from `config.ts` |

Uses: `Button`, `SocialIcon`, `Separator`

#### `Section`
Reusable wrapper for page sections. Sets max-width, padding, and optional heading.
| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | Section content |
| `className` | `string?` | Additional Tailwind classes |

#### `PageTransition`
Wraps page content with Framer Motion enter/exit animations.
| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | Page content |

Uses: `motion.div` from Framer Motion with `AnimatePresence`

---

### Page Components

#### `HeroCard`
The main introduction card on the home page.
| Prop | Type | Description |
|---|---|---|
| — | — | No props. Reads from `config.ts` |

Uses: `Card`, `Button`, `AvailabilityBadge`, `SocialIcon`, `AnimatedReveal`

Displays: name, role, company, tagline, profile image, email + LinkedIn links, availability status.

#### `ProjectCard`
Card for a single project with thumbnail, metadata, and link.
| Prop | Type | Description |
|---|---|---|
| `project` | `Project` | Project data object |

Uses: `Card`, `CardHeader`, `CardContent`, `Badge` (for tags), `Button` (for CTA)

Displays: cover image, title, one-line description, tags (domain/skill/company), external link or NDA notice. Each card can have its own accent color via `project.accentColor`.

#### `AboutCard`
Bio section with personal photo and interests.
| Prop | Type | Description |
|---|---|---|
| — | — | No props. Reads from `config.ts` |

Uses: `Card`, `AnimatedReveal`

Displays: bio paragraphs, personal photo, interests list, Rural Development Fellow mention.

#### `GalleryGrid`
Masonry-style grid of visual design work.
| Prop | Type | Description |
|---|---|---|
| `images` | `GalleryImage[]` | Array of image entries |

Uses: `AnimatedReveal` (staggered cascade)

Displays: grid of images with hover zoom effect. Links to Dribbble and Instagram at the bottom.

#### `ContactSection`
Full contact area with CTA and social links.
| Prop | Type | Description |
|---|---|---|
| — | — | No props. Reads from `config.ts` |

Uses: `Button`, `SocialIcon`, `Card`, `Tooltip`

Displays: "Let's build something together :)" heading, email link (prominent), social icon row, resume download button.

---

### Shared Components

#### `ThemeToggle`
Dark/light mode switch with animated icon transition.
| Prop | Type | Description |
|---|---|---|
| — | — | No props. Uses `next-themes` useTheme() hook |

Uses: `Toggle` (shadcn), `motion.div` for icon animation

#### `Tag`
Small pill displaying a project tag.
| Prop | Type | Description |
|---|---|---|
| `label` | `string` | Tag text |
| `variant` | `"default" \| "outline"?` | Visual style |

Uses: `Badge` (shadcn)

#### `SocialIcon`
Icon link for a social platform.
| Prop | Type | Description |
|---|---|---|
| `platform` | `"linkedin" \| "email" \| "twitter" \| "dribbble" \| "instagram"` | Which icon to render |
| `href` | `string` | Link URL |

Uses: `Button` (icon variant), `Tooltip`

#### `AnimatedReveal`
Wrapper that triggers Framer Motion animation when element enters viewport.
| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | Content to reveal |
| `direction` | `"up" \| "down" \| "left" \| "right"?` | Slide direction (default: `"up"`) |
| `delay` | `number?` | Delay in seconds (default: `0`) |
| `className` | `string?` | Additional classes |

Uses: `motion.div`, `useInView` from Framer Motion

#### `AvailabilityBadge`
Pulsing dot + "Available for Work" label.
| Prop | Type | Description |
|---|---|---|
| — | — | No props |

Uses: `Badge` (shadcn) with a custom pulsing dot via Tailwind `animate-pulse`

---

## Content Strategy

### File: `lib/config.ts`
```ts
export const siteConfig = {
  name: "Tanvi Sharma",
  displayName: "Tanvi",
  role: "Product Designer",
  company: { name: "Vymo", url: "https://vymo.com/" },
  location: "Bangalore",
  available: true,
  tagline: "I get a real kick out of making things that just work...",
  bio: [...],                    // Array of paragraph strings
  interests: [...],              // Array of interest strings
  email: "tanvi9330@gmail.com",
  resumeUrl: "https://drive.google.com/...",
  socials: {
    linkedin: "https://www.linkedin.com/in/tanvi-sharma-428544159/",
    twitter: "https://twitter.com/tanvi_456",
    dribbble: "https://dribbble.com/tanvi357",
    instagram: "https://instagram.com/_designbytanvi_",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Resume", href: "https://drive.google.com/...", external: true },
  ],
}
```

### File: `lib/projects.ts`
```ts
export type Project = {
  id: string
  title: string
  description: string
  tags: string[]
  company?: string
  image: string
  accentColor: string            // Tailwind color class for card accent
  link?: string                  // External case study URL
  nda?: boolean                  // If true, show NDA badge instead of link
  featured?: boolean             // Show on home page
}

export const projects: Project[] = [...]
```

### File: `lib/experience.ts`
```ts
export type Experience = {
  company: string
  role: string
  type: string                   // "B2B SaaS", "Web3", "Fellowship"
  url?: string
  current?: boolean
}

export const experience: Experience[] = [...]
```

### File: `lib/gallery.ts`
```ts
export type GalleryImage = {
  src: string
  alt: string
  width: number
  height: number                 // For masonry aspect ratio calculation
}

export const galleryImages: GalleryImage[] = [...]
```

---

## Responsive Strategy

### Breakpoints (Tailwind defaults)

| Breakpoint | Width | Label |
|---|---|---|
| `sm` | 640px | Mobile landscape |
| `md` | 768px | Tablet |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Wide desktop |

### What changes at each breakpoint

#### Mobile (< 768px)
- Navbar collapses to hamburger menu with slide-out drawer
- Hero card stacks vertically: text above, profile image below
- Project cards stack to single column
- Gallery grid: 2 columns
- Contact social icons wrap to 2 rows
- Typography scales down: headings ~70% of desktop size
- Page padding: `px-4`

#### Tablet (768px – 1023px)
- Navbar stays horizontal but with tighter spacing
- Hero card: side-by-side text and image
- Project cards: 2-column grid
- Gallery grid: 3 columns
- Page padding: `px-8`

#### Desktop (1024px+)
- Full layout as designed
- Project cards: 2-column grid with larger cards
- Gallery grid: 3–4 columns
- Max content width: `max-w-6xl` (1152px) centered
- Page padding: `px-8`

---

## Animation Plan

All animations use Framer Motion. Every animation completes in under 400ms. Animations are disabled if the user has `prefers-reduced-motion: reduce` set.

### Page Transitions
```
Enter: fade in + slide up 20px, duration 300ms, ease: easeOut
Exit: fade out, duration 200ms
```
Implemented via `PageTransition` wrapper using `AnimatePresence` with `mode="wait"`.

### Hero (page load)
Staggered entrance with 80ms delay between children:
1. Name fades in + slides up
2. Role + tagline fades in + slides up
3. CTA buttons fade in + slides up
4. Profile image fades in + scales from 0.95 to 1

### Scroll Reveals
`AnimatedReveal` component uses `useInView` with `once: true` and `margin: "-100px"`:
- Default: fade in + slide up 30px, duration 350ms
- Stagger children by 100ms when used in a list context

### Project Cards
- **Hover:** scale to 1.02, subtle shadow increase, image zooms to 1.05 inside the card (overflow hidden). Duration 250ms.
- **Scroll enter:** stagger left-to-right, 100ms between cards

### Gallery Grid
- **Scroll enter:** cascade effect — items stagger in with 50ms delay each, fade in + scale from 0.9
- **Hover:** image scale to 1.05, duration 250ms

### Theme Toggle
- Icon rotates/morphs between sun and moon, duration 300ms
- Background and color transitions handled via CSS `transition-colors duration-300` on the `html` element

### Nav
- Active link indicator slides to current item using `motion.div` with `layoutId`
- Mobile menu slides in from right, duration 250ms

### Reduced Motion
Wrap all animation variants in a check:
```ts
const prefersReducedMotion = useReducedMotion()
```
If true, all animations resolve instantly (duration: 0, no transforms).
