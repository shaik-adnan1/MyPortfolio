# Portfolio Build Prompt — "CLEARANCE"
### For: Yousuf Adnan Sk. · Senior Full Stack Engineer

> Paste everything below the line into Claude, Cursor, v0, Lovable, Bolt, or Windsurf.
> It is self-contained — the model does not need your resume file.

---

## ⚡ SHORT VERSION (use if your tool has a small input box)

> Build me a single-page developer portfolio for **Yousuf Adnan Sk., Senior Full Stack Engineer (3.5+ yrs)**, themed as a **zero-trust security console** — because his entire career is authentication, SSO, RBAC, and multi-tenant session management. The page behaves like an authenticated session: a persistent HUD in the corner shows a live mutating session token, a TTL counter, and a **clearance level that increments as the visitor scrolls**, so scrolling = privilege escalation. Sections are named as auth stages: Identity Challenge → Verified → Granted Scopes → Signed Claims → Session History → Protected Resources → Audit Trail → Open a Session.
> Palette: deep petrol-ink `#0C1416`, panel `#131F22`, bone text `#E8E2D6`, amber phosphor `#E9A23B`, oxide copper `#B4552D`, verify mint `#6FD2A8` (used only for "granted" states), deny red `#D4553F` (used once).
> Type: **Archivo** (variable, expanded width, 600–700) for display · **Martian Mono** for all labels, metadata, and the HUD · **Inter Tight** for body.
> Stack: **React 19 + Vite**, written in **plain JavaScript / JSX — no TypeScript, no Next.js, no framework beyond React** + Tailwind CSS + GSAP ScrollTrigger + Lenis smooth scroll + Motion + SplitType.
> Everything else — full content, animation specs, a11y and performance budgets — is in the long brief.

---

# ▓▓ FULL BRIEF ▓▓

## 0. Your role

You are the design lead at a small studio known for portfolios that could not be mistaken for anyone else's. This client has rejected three templated proposals already. Do **not** produce the default AI portfolio: no cream background with a high-contrast serif and a terracotta accent, no near-black page with one acid-green accent, no floating gradient blobs, no "01 / 02 / 03" numbered markers used as decoration, no generic glassmorphism cards.

Work in two passes:
1. **Plan first.** Write out the token system (color, type, layout, signature element) and one ASCII wireframe per section. Review the plan against this brief. If any part of it is what you'd produce for *any* developer portfolio, revise it and say what you changed.
2. **Then build**, deriving every color and type decision from the approved plan.

Spend your boldness in exactly one place — the session HUD. Everything around it stays quiet, precise, and disciplined.

---

## 1. The theme: CLEARANCE

**The concept.** Yousuf's work is not "web apps." It is *access*. John Hancock's Customer Secure Login. SSO, OIDC, OAuth 2.0, JWT, LDAP, RBAC, IBM ISAM, Ping Identity, Redis session management, strict multi-tenant isolation. So the portfolio is not a page you read — it is **a session you're granted**.

**The mechanic.** A visitor arrives unauthenticated. As they scroll, their clearance level rises. Section headers are auth events. The HUD tracks it live.

**The mood board in words.** Night flight deck, not cyberpunk. Anodized instrument housing, amber phosphor readouts, hairline engraved rules, bone-white silkscreen labels, the satisfying mechanical *click* of a physical toggle. Braun instrumentation meets Swiss data typography. Restrained, expensive, slightly cold — then one warm amber glow.

**Explicitly avoid:** Matrix rain, terminal-green-on-black, glitch text everywhere, skulls, hoodie-hacker imagery, binary as wallpaper. The vernacular here is *enterprise identity infrastructure*, not movie hacking.

---

## 2. Design system

### Color tokens
```css
--vault:      #0C1416;  /* base — deep petrol ink, never pure black */
--panel:      #131F22;  /* raised surfaces, cards, HUD housing */
--etch:       #1E2E31;  /* hairline rules, 1px borders, grid lines */
--bone:       #E8E2D6;  /* primary text */
--bone-dim:   #8A948F;  /* secondary text, metadata */
--amber:      #E9A23B;  /* PRIMARY ACCENT — active state, focus, HUD readout */
--copper:     #B4552D;  /* secondary accent — hovers, underlines, rules */
--mint:       #6FD2A8;  /* GRANTED / verified only. Never decorative. */
--deny:       #D4553F;  /* used exactly once, in the hero challenge. */
```
Rules: `--mint` appears only next to something genuinely verified (a granted scope, a passed check). `--deny` appears exactly once. `--amber` is the workhorse. Never gradient-blend `--amber` into `--copper` across a large fill; use them as separate signals.

### Typography
| Role | Face | Treatment |
|---|---|---|
| Display | **Archivo** (variable, `wdth` 110–125, `wght` 600–700) | Uppercase, tracking `-0.02em`, sizes 48–180px. Wide industrial signage. |
| Utility | **Martian Mono** (400/600) | ALL labels, eyebrows, timestamps, HUD, tech tags, section IDs. `letter-spacing: 0.08em`, uppercase, 10–13px. |
| Body | **Inter Tight** (400/500) | Paragraphs and bullets only. 16–19px, `line-height: 1.55`, max-width 68ch. |

Every piece of metadata on this page is Martian Mono. Every headline is Archivo Expanded. Body never competes.

### Structure & texture
- **Grid:** 12-col, 24px gutters, 1440px max container, 120–180px vertical rhythm between sections.
- **Rules:** 1px `--etch` hairlines. Zero border-radius on panels (max 2px). This is machined metal, not soft UI.
- **Grain:** a fixed 3–4% opacity SVG feTurbulence noise overlay across the whole page, `pointer-events: none`, `mix-blend-mode: overlay`. Non-negotiable — it's what stops it looking like flat CSS.
- **Corner ticks:** panels get 8px L-shaped corner brackets in `--etch`, not full borders. Instrument-panel detail.
- **Section IDs:** each section is labeled with a real path, not a number — `/challenge`, `/verify`, `/scopes`, `/claims`, `/sessions`, `/resources`, `/audit`, `/handshake`. The path *is* the structure and it encodes the auth flow, which is the point.

### Motion tokens
```
--ease-instrument: cubic-bezier(0.16, 1, 0.3, 1);   /* primary — decisive, weighted */
--ease-snap:       cubic-bezier(0.65, 0, 0.35, 1);  /* toggles, state flips */
--dur-fast: 180ms · --dur-base: 520ms · --dur-slow: 900ms
```
Stagger children at 40–60ms. Nothing bounces. Nothing springs playfully. Motion here should feel like a well-damped mechanical instrument settling into position.

---

## 3. Tech stack

```
React 19 + Vite 6      — plain JavaScript / JSX only
Tailwind CSS 4         — tokens above defined in @theme in globals.css
GSAP 3 + ScrollTrigger — pinning, scrubbed timelines, horizontal scroll
Lenis                  — smooth scroll (lerp 0.085), synced to ScrollTrigger via ticker
Motion (framer-motion) — component-level enter/exit, layout animations
SplitType              — per-line and per-character text masking
@fontsource-variable   — self-hosted Archivo, Martian Mono, Inter Tight
```

**Hard constraints on the stack:**
- **No TypeScript.** No `.ts` or `.tsx` files, no type annotations, no `interface` or `type` declarations, no `tsconfig.json`, no `@types/*` packages. Everything is `.js` / `.jsx`. Use JSDoc comments if a data shape genuinely needs documenting — nothing more.
- **No Next.js.** No App Router, no Pages Router, no `next/font`, `next/image`, `next/link`, or `next/head`. No server components, no SSR, no file-based routing.
- Client-side only. `npm run build` outputs a static `dist/` folder deployable to Netlify, Vercel static, Cloudflare Pages, or GitHub Pages with zero server runtime.
- No CMS, no database, no API calls. All content lives in plain JS objects exported from `src/data/`.

**Why Vite specifically:** Yousuf led the Create React App → Vite migration on the John Hancock CSL monorepo. Building his own site on Vite is consistent with that, and worth a one-line mention in the README.

**Fallback:** if the tool running this prompt can't scaffold a Vite project, produce a **single self-contained `index.html`** with React, GSAP, and Lenis loaded from CDN (or vanilla JS if React via CDN is impractical), everything inlined — same design, same content, same animations, no feature cuts.

---

## 4. Section-by-section build spec

### `/challenge` — Hero · Identity Challenge

**Layout.** Full viewport. Content sits on a 12-col grid, name spanning cols 1–9. Bottom-left: contact strip. Bottom-right: scroll cue.

**Content.**
- Eyebrow (mono): `SUBJECT · SK.YOUSUF.ADNAN` · `STATUS: UNVERIFIED` (in `--deny`)
- H1: **YOUSUF ADNAN SK.** — Archivo Expanded, clamp(56px, 11vw, 180px), two lines, tight leading (0.88)
- Subtitle: `SENIOR FULL STACK ENGINEER` in Martian Mono, `--amber`, letterspaced wide
- One line of positioning copy: *"Builds the front door. Then makes sure it holds."*
- Mono strip: `3.5+ YRS` · `REACT / NODE / AWS` · `IDENTITY & ACCESS` · `INDIA`

**Animation (the page-load sequence — this is the orchestrated moment).**
1. `0.0s` — Page is `--vault`. A single amber hairline draws horizontally across the viewport center, 400ms.
2. `0.4s` — Hairline splits vertically into the grid; 12 faint `--etch` column lines fade in at 6% opacity and stay for the whole page.
3. `0.6s` — The H1 renders as **scrambled hex characters** (`A3F1 9B2C…`) in Martian Mono, then resolves character-by-character into "YOUSUF ADNAN SK." in Archivo over 900ms, resolving left-to-right with a 30ms per-char stagger. **Run this exactly once per session** (store a flag) — it must never feel like a gimmick on repeat visits.
4. `1.3s` — `STATUS: UNVERIFIED` flips to `STATUS: VERIFIED` in `--mint` with a snap ease. This is the single `--deny` → `--mint` moment on the page.
5. `1.5s` — Subtitle and mono strip mask up from below, 50ms stagger.
6. `1.7s` — HUD materializes bottom-right.

Total under 2s. Provide a **Skip** affordance and a hard bypass under `prefers-reduced-motion`.

**Ambient.** A very slow (60s loop) radial amber glow drifting behind the name at 8% opacity. Nothing else moves.

---

### 🔑 THE SIGNATURE ELEMENT — Session HUD

Fixed, bottom-right on desktop (top strip on mobile), ~280px wide, `--panel` background, corner brackets, Martian Mono 10px. It contains:

```
┌ SESSION ─────────────────────┐
│ TOKEN  eyJhbG…4c7f2a1        │  ← last 8 chars mutate on scroll
│ TTL    00:14:52              │  ← counts down from page load
│ SCOPE  read:experience       │  ← updates to current section
│ ─────────────────────────    │
│ CLEARANCE  ███████░░░  L4/L8 │  ← THE progress bar
└──────────────────────────────┘
```

- **Clearance level** increments L0→L8 as each section enters the viewport. On increment: the bar segment fills with `--amber`, a 120ms `--mint` flash fires, and the scope string retypes. This replaces a boring scroll-progress bar and is the thing people will screenshot.
- **Token** last 8 hex chars re-randomize on scroll, throttled to ~8fps so it reads as *live*, not seizure-inducing.
- Clicking the HUD collapses it to a 40px amber dot. State persists.
- Under `prefers-reduced-motion`: static, no mutation, bar still updates.

---

### `/verify` — About · Identity Verified

**Layout.** Asymmetric split: left col (4/12) holds a sticky mono block of verified attributes; right col (7/12) holds the summary prose at 68ch.

**Left column (sticky, mono, each row with a `--mint` check glyph revealing on scroll):**
```
VERIFIED  ·  EXPERIENCE      3.5+ YEARS
VERIFIED  ·  DOMAIN          ENTERPRISE / STARTUP
VERIFIED  ·  SPECIALTY       IDENTITY & ACCESS
VERIFIED  ·  CURRENT         CRISKA BUSINESS CONSULTING
VERIFIED  ·  LOCATION        INDIA
```

**Right column — the summary, reset into first person and shortened (resume prose is written for ATS; this is written for humans):**

> Full Stack Engineer with 3.5+ years building scalable, enterprise-grade web applications. I pair frontend precision — React, Redux — with backend systems in Node.js and AWS to ship software that stays secure, fast, and maintainable. I've worked at startup speed and inside enterprise-scale collaboration, with a track record in architecture design, performance optimization, and mentoring engineering teams.

**Animation.** Prose reveals per-line with SplitType, clip-path mask from below, 60ms stagger, triggered at 70% viewport. Verified rows check off one at a time as the section scrubs, each with a soft amber pulse on the glyph.

---

### `/scopes` — Technical Skills · Granted Scopes

**The idea.** Skills are OAuth scopes. Render each as a small mono chip with a leading `+` glyph, grouped by claim type. Filter bar at top toggles groups; unselected chips drop to 25% opacity and desaturate rather than disappearing (keeps layout stable — no reflow jank).

**Groups and full contents:**

- **`scope:frontend`** — React.js · Redux Toolkit (RTK) · React Router · Angular · D3 · Vite · Jest · Cypress · React Testing Library (RTL) · JavaScript (ES6+) · HTML5 · CSS3 · Sass
- **`scope:backend`** — Node.js · Express.js · Java · Spring Boot · WebSockets · REST APIs · GraphQL · Redis · Kafka · Nginx
- **`scope:database`** — MySQL · MongoDB · Redis · PostgreSQL
- **`scope:cloud`** — AWS: EC2, S3, CloudFront, Lambda, ElastiCache, RDS, App Runner, CloudWatch, KMS, Route 53, ACM, WAF, Amplify, API Gateway, Data Pipelines · Azure AKS
- **`scope:devops`** — Docker · Kubernetes · CI/CD (TeamCity, Jenkins) · Terraform · CloudFormation · GitHub Actions
- **`scope:security`** — OAuth 2.0 · SSO · OIDC · JWT · Redis Session Management · IBM ISAM · Ping Identity
- **`scope:orm`** — Sequelize · Mongoose · Supabase · Neon
- **`scope:tools`** — New Relic · Jira · Confluence · GitHub · Figma · Postman · Insomnia · Bruno

**Animation.** On section enter, chips populate in a fast typewriter-ish cascade — 18ms stagger, scale from 0.96, opacity 0→1 — group by group, as if scopes are being granted in sequence. Group headers get a `--mint` "GRANTED" stamp when their group finishes. On hover: chip border goes `--amber`, 1px, no scale transform.

Give `scope:security` visual priority — it sits first or is marked `PRIMARY` — because it's the through-line of his entire career.

---

### `/claims` — Key Highlights · Signed Claims

Five claim cards, each rendered as a JWT-ish payload block: a mono key on the left, the human sentence on the right, and a small `--mint` signature glyph bottom-right that draws itself on reveal.

1. **`claim: architecture`** — Analyzes and re-architects existing applications, introducing modern scalable stacks that improve performance and long-term maintainability.
2. **`claim: collaboration`** — Works across cross-functional and global teams, keeping engineering, design, and product aligned on the same outcome.
3. **`claim: debugging`** — Calm under pressure, fast to root cause, focused on shipping stable production-ready systems.
4. **`claim: communication`** — A clear communicator and a genuine listener — aligns diverse viewpoints and steers teams toward practical, well-designed outcomes.
5. **`claim: standards`** — Holds a high technical bar through regular code review, architecture discussion, and collaborative learning.

**Animation.** Cards arrive in a staggered diagonal cascade (not a simple row). Each card's signature glyph is an SVG path animated with `stroke-dashoffset` over 600ms. Hover lifts the card 4px with a 1px `--copper` left border sliding in.

---

### `/sessions` — Experience · Session History

**The device: a horizontal scroll section.** Pin this section with ScrollTrigger and translate a horizontal track — the visitor scrolls *through the access log*. Two session blocks, presented newest-first, each formatted like a log entry.

#### SESSION 02 · ACTIVE
```
ISSUER    Criska Business Consulting Pvt. Ltd.
ROLE      Senior Full Stack Engineer
ISSUED    2024-02  ·  EXPIRES  —  ·  STATUS ● ACTIVE
LOCATION  India
```
Pulsing `--mint` dot on ACTIVE. This session holds **two protected resources** (below).

#### SESSION 01 · EXPIRED
```
ISSUER    DailyWellness AI.
ROLE      Full Stack Tech Lead
ISSUED    2023-01  ·  EXPIRES  2024-01  ·  STATUS ○ EXPIRED
LOCATION  India (Remote)
```
Muted to `--bone-dim`, holds one protected resource.

**Animation.** Horizontal track scrubs 1:1 with vertical scroll. Each session block parallaxes internally — the mono log header moves at 1.0x, the large role title at 0.85x — producing depth without a parallax cliché. A thin amber timeline rail runs beneath the track with a marker that slides as you scroll. On mobile, unpin and stack vertically.

---

### `/resources` — Projects · Protected Resources

Three full-width panels. Each is a "resource" the visitor's clearance now permits. Panel layout: mono resource header → description bullets → tech stack as scope chips → responsibilities in a collapsible mono block.

---

#### ▸ RESOURCE 01 — John Hancock: Customer Secure Login (CSL)
`Criska Business Consulting Pvt. Ltd.` · `Feb 2024 – Present`
**Tags:** `SINGLE SIGN-ON` · `MULTI-TENANT` · `RBAC` · `AI-POWERED`

**What it is:** One of Manulife / John Hancock's largest monorepo security applications, built with React.js and Node.js.

**Highlights**
- Led the migration of CSL from Create React App to **Vite**, cutting build times and dramatically speeding up local development.
- Defined modular design patterns and reusable component structures, improving scalability and maintainability across multiple teams.
- Hardened the code infrastructure against current best practices; wrote and optimized modular code throughout.
- Strengthened application performance by optimizing state management and API call patterns.
- Partnered with cross-functional stakeholders to shape the design of high-availability login systems.

**Tech stack**
- *Frontend:* React.js · Redux Toolkit · MUI Component Library (Storybook) · Jest · RTL
- *Backend:* Node.js · Express.js · JWT Authentication · Java · Spring Boot · Authorization · Kafka · Redis · LDAP
- *Database:* MySQL · PostgreSQL
- *Cloud:* GitHub · Azure · AKS
- *DevOps:* CI/CD · Docker · Kubernetes
- *Tools:* VS Code · Postman · Insomnia · Jira · New Relic

**Responsibilities** (collapsible `▸ RESPONSIBILITIES [5]`)
- Set the bar on code quality and technical excellence — reviewing code and catching architectural and technical issues early.
- Ran repeated application-flow walkthroughs, documentation passes, and integration demos so the whole team could analyze the work as a unit.
- Represented the team in cross-functional collaboration, taking coordination and leadership on shared work.
- Owned production bug response, coordinating across multiple teams to land the best combined fix.
- Built code structures that stay agile, readable, and easy for the next engineer to understand.

---

#### ▸ RESOURCE 02 — helm.events (Multi-Tenant SaaS Event Platform)
`Criska Business Consulting Pvt. Ltd.` · `Feb 2024 – Present`
**Tags:** `SINGLE SIGN-ON` · `MULTI-TENANT` · `RBAC` · `AI-POWERED`

**What it is:** A production-grade multi-tenant SaaS event management platform with role-based access for distinct user groups.

**Highlights**
- Architected and shipped the platform end to end, with RBAC across diverse user groups.
- Designed a PostgreSQL schema enforcing **strict tenant isolation** while keeping data access fast.
- Implemented secure session-based authentication backed by **Redis** for scalability and speed.
- Built event-driven workflows and asynchronous processing pipelines for real-time updates.
- Owned the full cloud infrastructure on AWS for high availability and secure delivery.
- **Achieved a 25–30% improvement in API response times** through targeted caching and query tuning.

> ⚠️ **Animate this number.** The `25–30%` is the single hardest metric in the resume. Give it a dedicated moment: a large Archivo Expanded numeral in `--amber` that counts 0 → 30 on a scrubbed ScrollTrigger, with a thin bar behind it filling in parallel and a mono caption reading `API RESPONSE TIME · IMPROVED`.

**Tech stack**
- *Frontend:* React.js · Redux Toolkit · ACM
- *Backend:* Node.js · Express.js · JWT Authentication · Authorization · Kafka · Redis · LDAP
- *Cloud & DevOps:* AWS (ECR, S3, CloudFront, ElastiCache, RDS, App Runner, Route 53, API Gateway, Data Pipelines) · GitHub · Azure · AKS
- *Database:* PostgreSQL
- *DevOps:* CI/CD · Docker · Kubernetes
- *Tools:* Vim · VS Code · Postman · Jira

---

#### ▸ RESOURCE 03 — DailyWellness-AI
`DailyWellness AI.` · `Jan 2023 – Jan 2024` · `Full Stack Tech Lead`
**Tags:** `AI-DRIVEN` · `WELLNESS` · `PRODUCT-BASED` · `FOUNDING ENGINEER`

**What it is:** An AI-powered wellness platform, built from zero.

**Highlights**
- Served as **founding engineer**, leading architecture, development, and deployment.
- Designed and implemented scalable backend systems on AWS (EC2, WAF, Amplify, Route 53) for performance, uptime, and security.
- Mentored developers, reviewed code, and established clean coding guidelines and documentation standards.
- Architected and delivered a high-performance frontend in React.js, Redux Toolkit, and Vite.
- Set up CI/CD pipelines via GitHub Actions, automating builds, tests, and deployments for fast iteration.
- Worked with design and AI teams to integrate analytics and personalization layers.

**Tech stack**
- *Frontend:* React.js · Redux Toolkit · Sass · Jest
- *Backend:* Node.js · Express.js · Redis · Mongoose · Hugging Face · Nginx · SSL/TLS
- *Database:* MongoDB
- *Cloud:* GitHub · AWS (Amplify, WAF, EC2, S3, Route 53, API Gateway)
- *DevOps:* CI/CD · GitHub Actions
- *Tools:* VS Code · Postman · Jira · Agile

**Responsibilities** (collapsible)
- Stood up and maintained AWS infrastructure across development, staging, and production using EC2, Amplify, WAF, and Route 53 for reliable deployments and uptime.
- Configured Nginx reverse proxies for routing and load balancing across backend services, improving system performance and stability.
- Designed database schemas and indexing strategies to optimize query performance and protect data integrity.
- Implemented secure API authentication, caching strategies, and error handling to improve backend reliability and scalability.

---

**Panel animation.** Each resource panel pins briefly on entry. The mono header types in character-by-character (25ms/char) as if being fetched. Bullets mask up with a 55ms stagger. Tech chips cascade in last. A faint amber scanline sweeps top-to-bottom across the panel exactly once on first reveal, 700ms — subtle, 6% opacity, never repeating.

---

### `/audit` — Education & Leadership · Audit Trail

Render as a genuine vertical log — a single hairline rail with entries pinned to it, mono timestamps left, content right. Entries reveal sequentially as the rail draws downward on scroll.

**Education**
```
2021 – 2025   B.Tech (Bachelor of Technology)
              VIT-AP University                          CGPA 70%
2020 – 2021   Board of Intermediate Education (BIEAP)
              Dr. BSR College                            Score 94%
2018 – 2019   Secondary (X)
              St. Francis School                         Score 90%
```

**Leadership — `PRIVILEGE: ELEVATED`**
```
2022 – 2023   President · Machine Learning Club, VIT-AP University
```
- Revived a near-inactive club and grew it into one of the university's top 3 biggest and most active technical communities.
- Organized and hosted seminars and hands-on sessions on GitHub, web development, and emerging technologies.
- Ran flagship events — **VR Experience** and **ML Project Expo** during VTAPP — drawing **500+ participants each**.
- Built a strong technical core team and mentored them through real-world project development.

**Animation.** The `500+` counts up on scrub, matching the `25–30%` treatment for visual rhyme. The rail draws with `stroke-dashoffset` tied 1:1 to scroll position.

---

### `/handshake` — Contact · Open a Session

Full-viewport closer. Centered. The HUD, now at `CLEARANCE L8/L8`, animates from its corner into the center of this section and expands into the contact panel — the payoff for scrolling the whole page. Get this transition right; it's the closing note.

```
CLEARANCE  ████████████  L8/L8   FULL ACCESS GRANTED
```

Headline: **LET'S OPEN A SESSION** (Archivo Expanded)
Sub: `Available for senior full stack and platform engineering roles.`

Contact rows, mono, each a copy-to-clipboard button (on copy: the row flashes `--mint` and the label swaps to `COPIED` for 1.2s):
```
EMAIL     yousufwrk0@gmail.com
PHONE     +91 9866437107
LINKEDIN  [ADD YOUR URL]
GITHUB    [ADD YOUR URL]
LOCATION  India
```
Plus a primary CTA button: **DOWNLOAD RESUME** → `/sk_yousuf_adnan_resume.pdf`, styled as an amber-bordered mono button that fills with `--amber` on hover (text inverts to `--vault`).

**Footer:** a single mono line — `SESSION TERMINATED · © 2026 YOUSUF ADNAN SK. · BUILT WITH REACT + VITE`

---

## 5. Navigation

No conventional navbar. Instead: a fixed **left-edge vertical rail** (desktop only) listing the eight section paths in 10px Martian Mono, rotated 90°, with the active one in `--amber` and a small filled square marker that slides between them. Clicking scrolls via Lenis. On mobile, this collapses into the top HUD strip with a tap-to-expand section list.

---

## 6. Interaction details

- **Custom cursor** (desktop, pointer-fine only): a 6px amber dot inside a 28px `--etch` ring. Ring scales to 48px and the dot inverts over interactive elements. Over the HUD it becomes a mono crosshair. Keep it lightweight — `transform` only, `requestAnimationFrame`, no layout reads.
- **Magnetic buttons:** primary CTAs pull toward the cursor within a 60px radius, max 8px displacement.
- **Hover on tech chips:** shows a mono tooltip with the scope group it belongs to.
- **Keyboard:** every interactive element has a visible `--amber` 2px focus ring with a 2px offset. Full tab order. Skip-to-content link.
- **Sound:** none. No autoplay audio, ever.

---

## 7. Accessibility, performance, SEO — the quality floor

**Accessibility**
- Respect `prefers-reduced-motion: reduce` genuinely: disable Lenis, kill all scrub timelines, replace reveals with simple 200ms opacity fades, freeze the HUD token mutation. The site must remain fully readable and navigable.
- Contrast: `--bone` on `--vault` and `--amber` on `--vault` must both clear WCAG AA (4.5:1). Verify — don't assume. `--bone-dim` is for large or non-essential text only.
- Semantic HTML: one `<h1>`, `<section>` per block with `aria-labelledby`, `<nav>` for the rail, real `<button>` elements.
- The HUD is decorative — `aria-hidden="true"` — but the underlying scroll progress is exposed via a visually-hidden live region.
- All animation is progressive enhancement. Content is present in the DOM before JS runs.

**Performance**
- Lighthouse targets: Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100.
- LCP < 2.0s, CLS < 0.05, INP < 200ms.
- Self-host fonts via `@fontsource-variable/archivo`, `@fontsource/martian-mono`, and `@fontsource-variable/inter-tight` (or local `@font-face` with `.woff2` files in `public/fonts/`). Subset to Latin, `font-display: swap`. Preload only the display face with a `<link rel="preload">` in `index.html`. No Google Fonts CDN request at runtime.
- Animate `transform` and `opacity` only. Never animate `width`, `height`, `top`, or `left`.
- `will-change` applied surgically and removed after each animation completes.
- Kill every ScrollTrigger on unmount. Debounce resize handlers.
- Total JS bundle under 250KB gzipped. Lazy-load GSAP plugins for below-the-fold sections.

**SEO**
- Title: `Yousuf Adnan Sk. — Senior Full Stack Engineer`
- Description: `Senior Full Stack Engineer with 3.5+ years building enterprise-grade, secure web applications with React, Node.js, and AWS. Identity, access, and multi-tenant platforms.`
- Open Graph + Twitter card images (1200×630) rendered in the site's own visual language — the HUD at L8 on `--vault`.
- JSON-LD `Person` schema with `name`, `jobTitle`, `email`, `alumniOf`, `knowsAbout`, `sameAs`.
- `robots.txt` and `sitemap.xml` in `public/`.
- Since there's no Next.js metadata API here, all `<title>`, `<meta>`, Open Graph, Twitter card, and JSON-LD tags are written directly into `index.html`. Do not pull in `react-helmet` for a single-page site — static tags are correct and cost nothing.

---

## 8. Responsive rules

| Breakpoint | Behavior |
|---|---|
| ≥1280px | Full experience. Side rail, corner HUD, horizontal session scroll, custom cursor. |
| 1024–1279px | Rail collapses to icons. Session track still horizontal but shorter. |
| 768–1023px | HUD moves to a top strip. Session history unpins and stacks. Grid → 8 col. |
| <768px | Single column, 20px gutters. No custom cursor. No pinning at all. Reveals become simple fade-ups. H1 clamps to 48px. HUD becomes a 4px amber top progress bar plus a tappable clearance chip. |

Mobile is not a degraded version — the theme survives via type, color, grain, and the top progress bar. Test the whole page at 375px.

---

## 9. Deliverables

```
index.html                  meta, OG, Twitter, JSON-LD, font preload
vite.config.js
tailwind.config.js
public/
├─ sk_yousuf_adnan_resume.pdf
├─ og-image.png             1200×630, HUD at L8 on --vault
├─ robots.txt
└─ sitemap.xml
src/
├─ main.jsx                 React root
├─ App.jsx                  section composition, Lenis provider
├─ styles/globals.css       @theme tokens, base, grain, reduced-motion
├─ components/
│  ├─ hud/SessionHUD.jsx            ← the signature element
│  ├─ nav/SideRail.jsx
│  ├─ sections/Challenge.jsx
│  ├─ sections/Verify.jsx
│  ├─ sections/Scopes.jsx
│  ├─ sections/Claims.jsx
│  ├─ sections/Sessions.jsx
│  ├─ sections/Resources.jsx
│  ├─ sections/Audit.jsx
│  ├─ sections/Handshake.jsx
│  └─ ui/  ScopeChip · Panel · CornerBrackets · Counter · MonoLabel · Cursor · Grain
├─ hooks/  useLenis.js · useScrollClearance.js · useReducedMotion.js · useSplitReveal.js
├─ data/   profile.js · skills.js · experience.js · projects.js · education.js
└─ lib/    gsap.js  (registers plugins, syncs Lenis ↔ ScrollTrigger ticker)
```

Every file above is `.js` or `.jsx`. If you generate a `.ts` or `.tsx` file anywhere in this project, you have made a mistake — convert it.

**Also produce:** a `README.md` covering `npm install` / `npm run dev` / `npm run build`, where to edit content (`src/data/`), how to swap the accent color in one place (`--amber` in `globals.css`), and deploy notes for the static `dist/` output.

---

## 10. Definition of done

- [ ] Every single line of resume content above appears on the page — no bullet dropped, no tech omitted.
- [ ] The clearance level demonstrably rises L0 → L8 across a full scroll.
- [ ] Load sequence completes in under 2s and runs only once per session.
- [ ] `25–30%` and `500+` both animate as scrubbed counters.
- [ ] Horizontal session scroll works on desktop and cleanly unpins on mobile.
- [ ] `prefers-reduced-motion` produces a calm, fully functional page.
- [ ] Keyboard-only navigation reaches every interactive element with visible focus.
- [ ] 375px width is genuinely good, not merely unbroken.
- [ ] Lighthouse ≥ 90 / 100 / 95 / 100.
- [ ] Nothing on the page resembles a portfolio template.
- [ ] Zero `.ts` / `.tsx` files, zero `next` packages in `package.json`. `npm run build` produces a static `dist/`.

---

## 11. Do not

- Do not add a blog, testimonials, a fake "trusted by" logo wall, or client counts. None of it is real.
- Do not invent metrics. The only quantified claims are `3.5+ years`, `25–30%`, `500+ participants`, `top 3 club`, and the education scores.
- Do not use emoji anywhere in the UI.
- Do not use purple-to-blue gradients, glassmorphism, or `border-radius: 16px` cards.
- Do not animate everything. If a section already has a strong reveal, its children stay still.
- Do not let the theme obscure the content — a recruiter must be able to scan this in 30 seconds and find the stack, the companies, and the contact details.

---

## APPENDIX — Alternate themes

If CLEARANCE isn't the direction, keep the entire content spec and swap only the concept layer:

**A. "BUILD PIPELINE"** — the page is a CI/CD run. Sections are stages (`checkout → install → test → build → deploy`), each with a live status line, duration, and a green check on completion. Palette shifts to graphite + terminal-white + a single build-green. Signature: a top-mounted pipeline bar where stages complete as you scroll.

**B. "MONOREPO"** — the page is an IDE. A file tree on the left is the navigation; each section is a "file" that opens in the main pane with a tab bar, line numbers, and a minimap that doubles as scroll progress. Palette: warm charcoal, syntax-derived accents used sparingly. Signature: the minimap.

**C. "OBSERVABILITY"** — the page is a New Relic-style telemetry dashboard for a career. Sections are panels, metrics are real resume numbers, the timeline is an event stream. Palette: midnight slate, chart-line teal, alert amber. Signature: a live sparkline in the header that plots section-by-section engagement.

CLEARANCE remains the recommendation: it is the only one of the four that is specifically *his*, since identity and access is the actual spine of his experience.
