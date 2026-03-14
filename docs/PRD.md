# PRD: Tanvi Sharma — Portfolio Website

---

## Purpose & Goals

This is a personal portfolio site for Tanvi Sharma, a Product Designer currently at Vymo. It exists to do three things:

1. **Get interviews.** A recruiter or hiring manager lands here, scans it in under 60 seconds, and leaves thinking "I need to talk to her." Every section should push toward that outcome.
2. **Show range.** Tanvi's work spans B2B SaaS, Web3, community platforms, and freelance web design. The site should make this feel like versatility, not fragmentation.
3. **Be a design artifact itself.** The site is the first case study. If the portfolio doesn't feel like a well-designed product, nothing inside it matters.

### Primary CTA
Get visitors to reach out — via email, LinkedIn, or downloading the resume.

### Secondary CTA
Get visitors to read at least one case study.

---

## Target Audience

### Primary: Recruiters & Hiring Managers
- Scanning 20+ portfolios in a session
- Looking for: role clarity, project impact, visual taste, communication skills
- They skim. They don't read. Design for scanning first, reading second.
- They care about: what you did, what changed because of it, and whether you can articulate it

### Secondary: Design Peers & Collaborators
- Other designers, potential collaborators, people from the design community
- Looking for: craft quality, process thinking, personality
- They'll spend more time and notice details

### Tertiary: Founders & Product Leads
- Evaluating whether to hire or freelance with Tanvi
- Looking for: evidence of product thinking, not just visual execution

---

## Content Sections

### 1. Nav
- Fixed/sticky navigation
- Links: Home, Projects, About, Resume (external link)
- Dark/light mode toggle — visible and easy to reach
- Tanvi's name or a small logo mark as the home anchor

### 2. Hero
- **What it communicates:** "I'm Tanvi. I'm a product designer. I'm available."
- Full name, role, current company (@Vymo), availability status
- One-liner: "I get a real kick out of making things that just work. No fuss, no confusion — just good design that helps people get things done."
- Quick-access links: Email, LinkedIn
- This section should feel like a confident introduction, not a wall of text. The personality comes through in the writing and the visual treatment, not in volume.
- Profile image present but not the centerpiece — the words and layout carry the identity.

### 3. Projects
- **What it communicates:** "Here's proof. I solve real problems across different domains."
- Show 4 primary projects. Each project card includes:
  - Project title
  - One-line description (what the project was, not what you learned)
  - Tags (domain, skills, company)
  - Thumbnail/cover image
  - Link to full case study (Notion, Behance, or internal page)

#### Project list (in display order):
1. **Scaling 'Sales Performance Dashboard' for the Web** — Vymo, B2B, Product Thinking. Lead with this — it's the most relevant to recruiter audiences. No external link (NDA), so the card itself should communicate enough.
2. **Designing a Poll Feature for Avalon Scenes** — Product Thinking, Research, Web Design. Capstone project with a full case study.
3. **A Platform to Bring Transparency in the Bitcoin Ecosystem (NewBits)** — IDS, Web3, Framer. Shows visual range and ability to ship in Framer.
4. **Designing Dr. Warrier's Workshop Booking Page** — Landing Page, Visual, Concept Project. Shows freelance/independent work and visual craft.

#### NDA projects:
- Vymo dashboard and TrueMint (IDS) are under NDA. Show what you can — the problem space, your role, tags — without leaking deliverables. A "Contact me for details" note is fine.

#### Archive (optional):
- Caretaker booking app (WIP) can sit in an expandable archive section or be omitted entirely. Don't show unfinished work prominently.

### 4. About
- **What it communicates:** "I'm a real person with depth beyond my job title."
- Short bio — who you are, where you work, what kind of designer you are
- Background note: agency experience, B2B SaaS, Rural Development Fellow (this is distinctive — include it, it sets you apart from every other product designer)
- Personal interests: climbing mountains, gardening, painting, kombucha hunting. This is memorable. Keep it.
- This section should feel warm and human. Not a LinkedIn summary. A conversation.

### 5. Gallery
- **What it communicates:** "I have visual range and I'm always making things."
- Grid or masonry layout showcasing visual design work
- Dribbble challenge pieces, Photoshop/Illustrator explorations
- No heavy descriptions needed — let the visuals breathe
- Links out to Dribbble and Instagram (@_designbytanvi_) for more

### 6. Footer / Contact
- **What it communicates:** "Let's talk. Here's how."
- Headline: "Let's build something together :)"
- Email (tanvi9330@gmail.com), LinkedIn, Twitter, Dribbble, Instagram
- Resume download/link
- Back to top
- This is the conversion zone. Make the email and LinkedIn links impossible to miss.

---

## Visual Direction

### Theme
- Dual mode: dark and light, controlled by a toggle
- Dark mode is the default — sets a more dramatic, immersive first impression
- Light mode should feel equally designed, not like an afterthought
- Both modes share the same vibrant accent palette

### Color
- Vibrant saturated palette. Not neon — rich and intentional.
- Use color to create energy, draw attention to CTAs, and differentiate project cards
- Each project card can carry its own accent color to create visual variety in the grid
- Background surfaces should contrast enough to let vibrant accents pop without clashing
- Avoid using color as decoration. Every color choice should guide the eye or communicate hierarchy.

### Typography
- Modern geometric sans-serif family (in the spirit of Space Grotesk, Satoshi, or similar)
- One typeface family with multiple weights is enough — don't over-mix
- Large, confident headings. Readable body text. Clear hierarchy through size and weight, not through using five different fonts.
- Type should feel editorial in how it's set (generous line height, intentional measure) even though the face itself is geometric

### Spacing & Density
- Balanced layout — not drowning in whitespace, not cramped
- Sections should have clear breathing room between them
- Within sections, elements sit comfortably — readable without feeling sparse
- On mobile, density can increase slightly, but never feel cluttered

### Imagery
- Photo-heavy: large project thumbnails, personal photos in the about section, visual work in the gallery
- Abstract/geometric accents: shapes, gradients, or patterns used as decorative elements behind or alongside photos — not replacing them
- The Nandi bull image from the current site is a nice personal touch — keep cultural/personal imagery like this
- Project images should be high-quality mockups or screenshots, not raw Figma exports

---

## Interactions & Motion

The site should feel alive. Motion is a design tool here, not a gimmick.

### Page Load
- Staggered entrance animation for hero elements — name, tagline, and links animate in sequentially
- Not a loading screen. Content appears quickly but with choreographed timing.

### Scroll
- Scroll-triggered reveals for each section — elements fade/slide in as they enter the viewport
- Project cards can have a subtle parallax or stagger effect as the user scrolls through
- Gallery images can animate in with a masonry cascade

### Hover
- Project cards respond to hover — scale shift, color change, or image zoom
- Links and CTAs have clear hover/active states with smooth transitions
- Social icons in the footer react to hover with color or motion

### Toggle
- Dark/light mode toggle should animate the transition — not a hard cut, but a smooth crossfade of backgrounds and colors

### Navigation
- Smooth scroll to sections when nav links are clicked
- Active section indicator in the nav updates as the user scrolls

### Guiding Principle
Motion should feel playful and dynamic but never slow the user down. Every animation should complete in under 400ms. Nothing should block interaction. If a visitor is scrolling fast, animations should resolve instantly — don't make them wait.

---

## What Makes This Stand Out

Most product design portfolios look the same: white background, case study cards, "Hi I'm [name]" hero. This one should be different because:

1. **The site is the portfolio.** The toggle, the motion, the layout decisions — all of it demonstrates design thinking before a single case study is opened. A recruiter should feel the craft immediately.

2. **Vibrant color in a sea of monochrome.** Most portfolios play it safe with black and white. A vibrant, intentional palette signals creative confidence.

3. **Editorial structure, product designer content.** The information hierarchy is magazine-quality — clear, scannable, layered — but the content itself proves product thinking (research, metrics, outcomes).

4. **The human details.** Rural Development Fellow. Kombucha hunting. Mountain climbing. These aren't filler — they're differentiators. No other candidate has this exact story.

5. **"This felt like an experience."** The visitor should leave feeling like they just used a well-designed product, not like they read a resume online. The motion, the pacing, the transitions — it all adds up to something that feels intentional and complete.

---

## Out of Scope (for this PRD)

- Tech stack decisions
- Hosting and deployment
- CMS or content management approach
- SEO and analytics implementation
- Blog or writing section
- Case study page templates (separate PRD if needed)
