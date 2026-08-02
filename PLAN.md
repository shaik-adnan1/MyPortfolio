# CLEARANCE — Build Plan (Pass 1)

Design lead sign-off document. Every color, type and motion decision in the build derives from
this file. Reviewed against the brief at the bottom.

---

## 1. Token system

### 1.1 Color

| Token | Hex | Job | Where it is allowed |
|---|---|---|---|
| `--vault` | `#0C1416` | Page base. Deep petrol ink, never pure black. | `body`, section backgrounds |
| `--panel` | `#131F22` | Raised surfaces. | HUD housing, resource panels, claim cards |
| `--etch` | `#1E2E31` | 1px hairlines, grid columns, corner brackets. | Rules only. Never a fill. |
| `--bone` | `#E8E2D6` | Primary text. | H1–H3, body, chip labels |
| `--bone-dim` | `#8A948F` | Secondary text, metadata. | mono meta, expired session, captions |
| `--amber` | `#E9A23B` | **Workhorse accent.** Active state, focus, HUD readout, counters. | everywhere a signal is "live" |
| `--copper` | `#B4552D` | Secondary accent. | hover borders, underline rules, card left-border |
| `--mint` | `#6FD2A8` | **GRANTED only.** | verified rows, granted stamps, signature glyphs, ACTIVE dot, copy confirm |
| `--deny` | `#D4553F` | **Exactly once.** | `STATUS: UNVERIFIED` in hero, pre-flip |

**Measured contrast on `--vault`** (WCAG 2.1 relative luminance, computed not guessed):

```
bone      #E8E2D6  →  14.43 : 1   AAA   body text OK
amber     #E9A23B  →   8.60 : 1   AAA   readouts, counters OK
mint      #6FD2A8  →  10.17 : 1   AAA   granted states OK
bone-dim  #8A948F  →   5.96 : 1   AA    metadata OK at any size
deny      #D4553F  →   4.59 : 1   AA    single hero label OK
copper    #B4552D  →   3.80 : 1   FAIL  ⚠ non-text only
```

→ **Hard rule adopted:** `--copper` never carries text. It is a rule/border/hover-stroke token
exclusively. On `--panel` every passing value above improves (amber 7.78:1, bone-dim 5.39:1),
so nothing regresses inside cards.

Anti-rule: `--amber` and `--copper` never gradient-blend across a large fill. They are two
separate signals — amber = live, copper = touched.

### 1.2 Type

| Role | Face | Spec |
|---|---|---|
| Display | **Archivo Variable** | `wdth` 110–125, `wght` 600–700, uppercase, `tracking -0.02em`, 48–180px |
| Utility | **Martian Mono** 400/600 | uppercase, `letter-spacing 0.08em`, 10–13px. ALL labels, eyebrows, timestamps, HUD, tags, section IDs |
| Body | **Inter Tight Variable** 400/500 | 16–19px, `line-height 1.55`, `max-width 68ch` |

Rule: if it is metadata it is Martian Mono. If it is a headline it is Archivo Expanded. Body
never competes — it is the only face that is not uppercase and not letterspaced.

Archivo is the LCP face → copied to `public/fonts/`, declared with a local `@font-face`, and
preloaded from `index.html`. Mono + body come from `@fontsource*` imports (not preloaded, so
they never contend with the H1).

### 1.3 Layout

```
container   1440px max, 24px gutters, 12 col
rhythm      120px (mobile) → 180px (desktop) between sections
radius      0px on panels. 2px absolute max. This is machined metal.
rules       1px --etch hairlines
brackets    8px L-shaped corner ticks in --etch, never full borders
grid        12 fixed --etch column lines at 6% opacity, drawn during the load
            sequence, persist for the whole page, pointer-events: none
grain       fixed SVG feTurbulence, 3.5% opacity, mix-blend-mode: overlay
section id  a real path, not a number: /challenge /verify /scopes /claims
            /sessions /resources /audit /handshake
```

### 1.4 Motion

```
--ease-instrument  cubic-bezier(0.16, 1, 0.3, 1)   primary, decisive, weighted
--ease-snap        cubic-bezier(0.65, 0, 0.35, 1)  toggles, state flips
--dur-fast 180ms · --dur-base 520ms · --dur-slow 900ms
stagger 40–60ms · nothing bounces · nothing springs
```

Model: a well-damped mechanical instrument settling into position. Any overshoot is a bug.

### 1.5 Signature element — Session HUD

The single place boldness is spent. Everything else stays quiet.

```
┌ SESSION ─────────────────────┐
│ TOKEN  eyJhbG…4c7f2a1        │  last 8 hex chars remutate on scroll, 8fps
│ TTL    00:14:52              │  counts down from load
│ SCOPE  read:experience       │  retypes on section change
│ ────────────────────────     │
│ CLEARANCE  ███████░░░  L4/L8 │  8 segments, THE progress indicator
└──────────────────────────────┘
```

- Fixed bottom-right ≥1024px · top strip 768–1023px · 4px top bar + clearance chip <768px
- L0 at load → **L1 is granted by the hero's UNVERIFIED→VERIFIED flip** → +1 per section → L8
- On increment: segment fills `--amber`, 120ms `--mint` flash, scope string retypes
- Click collapses to a 40px amber dot; state persists in `localStorage`
- `aria-hidden="true"`; real progress exposed via a visually-hidden `aria-live` region
- `prefers-reduced-motion`: static token, no flash, bar still updates
- **Payoff:** at `/handshake` it flies from the corner to the center and hands off into the
  contact panel at `L8/L8 FULL ACCESS GRANTED`

---

## 2. Wireframes

### `/challenge` — Hero · Identity Challenge

```
┌──────────────────────────────────────────────────────────────────────┐
│ ┊    ┊    ┊    ┊    ┊    ┊    ┊    ┊    ┊    ┊    ┊    ┊  ← 12 col   │
│ SUBJECT · SK.YOUSUF.ADNAN            STATUS: UNVERIFIED→VERIFIED     │
│                                                                      │
│  Y O U S U F                            (( slow amber radial ))      │
│  A D N A N   S K .          ← cols 1-9, clamp(56,11vw,180), lh .88   │
│                                                                      │
│  SENIOR FULL STACK ENGINEER      ← mono, amber, wide tracking        │
│  Builds the front door. Then makes sure it holds.                    │
│                                                                      │
│  3.5+ YRS · REACT / NODE / AWS · IDENTITY & ACCESS · INDIA           │
│                                                                      │
│  EMAIL / PHONE / LI / GH                    SCROLL TO AUTHENTICATE ↓ │
│                                                    ┌ SESSION ──────┐ │
└────────────────────────────────────────────────────┴───────────────┴─┘
```
Load sequence 0→1.7s: hairline draw → grid split → hex-scramble resolve → deny→mint flip
(grants L1) → subtitle/strip mask up → HUD materialize. Once per session, Skip affordance,
hard bypass under reduced-motion.

### `/verify` — About · Identity Verified

```
┌──────────────────────────────────────────────────────────────────────┐
│ /verify ─────────────────────────────────── IDENTITY VERIFIED  L2    │
│ ┌─ sticky, 4/12 ────────┐   ┌─ 7/12, 68ch ──────────────────────┐    │
│ │ ✓ EXPERIENCE 3.5+ YRS │   │ Full Stack Engineer with 3.5+     │    │
│ │ ✓ DOMAIN   ENT/STARTUP│   │ years building scalable,          │    │
│ │ ✓ SPECIALTY IDENTITY  │   │ enterprise-grade web applications.│    │
│ │ ✓ CURRENT   CRISKA    │   │ I pair frontend precision …       │    │
│ │ ✓ LOCATION  INDIA     │   │                                   │    │
│ └───────────────────────┘   └───────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────────┘
```
Rows check off one at a time on scrub, amber pulse per glyph. Prose reveals per line
(SplitType + clip-path mask), 60ms stagger, trigger at 70%.

### `/scopes` — Skills · Granted Scopes

```
┌──────────────────────────────────────────────────────────────────────┐
│ /scopes ────────────────────────────────────── GRANTED SCOPES  L3    │
│ [ALL] [security PRIMARY] [frontend] [backend] [database] [cloud] …   │
│                                                                      │
│ scope:security   PRIMARY                            ▣ GRANTED        │
│  +OAuth 2.0  +SSO  +OIDC  +JWT  +Redis Session Mgmt  +IBM ISAM …     │
│ scope:frontend                                      ▣ GRANTED        │
│  +React.js  +Redux Toolkit  +React Router  +Angular  +D3  +Vite …    │
│ … backend · database · cloud · devops · orm · tools                  │
└──────────────────────────────────────────────────────────────────────┘
```
Unselected chips → 25% opacity + desaturate, never removed (zero reflow). 18ms cascade,
scale 0.96→1, group by group. `--mint` GRANTED stamp when a group finishes. Security first.

### `/claims` — Highlights · Signed Claims

```
┌──────────────────────────────────────────────────────────────────────┐
│ /claims ─────────────────────────────────────── SIGNED CLAIMS  L4    │
│  ┌───────────────────────┐    ┌───────────────────────┐              │
│  │ claim: architecture   │    │ claim: collaboration  │   diagonal   │
│  │ Analyzes and re-arch… │    │ Works across cross-…  │   cascade    │
│  │                    ✓⌁ │    │                    ✓⌁ │              │
│  └───────────────────────┘    └───────────────────────┘              │
│       ┌───────────────────────┐    ┌───────────────────────┐         │
│       │ claim: debugging      │    │ claim: communication  │         │
│  ┌───────────────────────┐                                           │
│  │ claim: standards      │   ⌁ = SVG signature, stroke-dashoffset    │
└──────────────────────────────────────────────────────────────────────┘
```
Hover: 4px lift + 1px `--copper` left border slides in.

### `/sessions` — Experience · Session History (pinned horizontal)

```
┌──────────────────────────────────────────────────────────────────────┐
│ /sessions ─────────────────────────────────── SESSION HISTORY  L5    │
│  ══════════════ scroll down → track moves left ═════════════════▶    │
│  ┌── SESSION 02 · ACTIVE ────┐  ┌── SESSION 01 · EXPIRED ───┐  ┌───┐ │
│  │ ISSUER  Criska Business…  │  │ ISSUER  DailyWellness AI. │  │EOF│ │
│  │ ROLE    Senior FSE        │  │ ROLE    FS Tech Lead      │  │2  │ │
│  │ ISSUED  2024-02 · ● ACTIVE│  │ ISSUED  2023-01→2024-01   │  │SES│ │
│  │ SENIOR FULL      ←0.85x   │  │ ○ EXPIRED     (bone-dim)  │  │SIO│ │
│  │ STACK ENGINEER            │  │ FULL STACK TECH LEAD      │  │NS │ │
│  │ holds 2 protected res.    │  │ holds 1 protected res.    │  └───┘ │
│  └───────────────────────────┘  └───────────────────────────┘        │
│  ──────●──────────────────────────────────────────────── amber rail  │
└──────────────────────────────────────────────────────────────────────┘
```
1:1 scrub. Header 1.0x / title 0.85x internal parallax. Unpins and stacks <1024px.

### `/resources` — Projects · Protected Resources

```
┌──────────────────────────────────────────────────────────────────────┐
│ /resources ──────────────────────────────── PROTECTED RESOURCES  L6  │
│ ┌ ▸ RESOURCE 01 — John Hancock: Customer Secure Login ─────────────┐ │
│ │ Criska · Feb 2024–Present   [SSO][MULTI-TENANT][RBAC][AI-POWERED]│ │
│ │ What it is: One of Manulife / John Hancock's largest monorepo …  │ │
│ │ HIGHLIGHTS — 5 bullets, mask up 55ms stagger                     │ │
│ │ STACK  frontend/backend/database/cloud/devops/tools → chips      │ │
│ │ ▸ RESPONSIBILITIES [5]                       (collapsible mono)  │ │
│ └──────────────── amber scanline sweeps once, 700ms, 6% ───────────┘ │
│ ┌ ▸ RESOURCE 02 — helm.events ─────────────────────────────────────┐ │
│ │  …          ┌────────────────────────┐                           │ │
│ │             │  3 0 %   ███████░░░░   │  ← scrubbed 0→30 counter  │ │
│ │             │  RANGE 25–30%          │                           │ │
│ │             │  API RESPONSE TIME · IMPROVED                      │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│ ┌ ▸ RESOURCE 03 — DailyWellness-AI ────────────────────────────────┐ │
└──────────────────────────────────────────────────────────────────────┘
```
Header types in at 25ms/char as if being fetched.

### `/audit` — Education & Leadership · Audit Trail

```
┌──────────────────────────────────────────────────────────────────────┐
│ /audit ────────────────────────────────────────── AUDIT TRAIL  L7    │
│  2021–2025 ├─ B.Tech (Bachelor of Technology)                        │
│            │  VIT-AP University                        CGPA 70%      │
│  2020–2021 ├─ Board of Intermediate Education (BIEAP)                │
│            │  Dr. BSR College                          Score 94%     │
│  2018–2019 ├─ Secondary (X)                                          │
│            │  St. Francis School                       Score 90%     │
│            ┆                              PRIVILEGE: ELEVATED        │
│  2022–2023 ├─ President · Machine Learning Club, VIT-AP University   │
│            │  • Revived a near-inactive club → top 3 …              │
│            │  • VR Experience + ML Project Expo  →  5 0 0 +  ←scrub  │
│            ▼  rail draws with stroke-dashoffset, 1:1 to scroll       │
└──────────────────────────────────────────────────────────────────────┘
```

### `/handshake` — Contact · Open a Session

```
┌──────────────────────────────────────────────────────────────────────┐
│                                                                      │
│      CLEARANCE ████████████ L8/L8   FULL ACCESS GRANTED              │
│         ↑ the HUD flies here from the corner and hands off           │
│                                                                      │
│              L E T ' S   O P E N   A   S E S S I O N                 │
│         Available for senior full stack and platform roles.          │
│                                                                      │
│      EMAIL     yousufwrk0@gmail.com                  [copy]          │
│      PHONE     +91 9866437107                        [copy]          │
│      LINKEDIN  linkedin.com/in/adnan-a-shaik-…       [copy]          │
│      GITHUB    github.com/shaik-adnan1               [copy]          │
│      LOCATION  India                                                 │
│                                                                      │
│              [  DOWNLOAD RESUME  ]  ← amber border, fills on hover   │
│  SESSION TERMINATED · © 2026 YOUSUF ADNAN SK. · BUILT WITH REACT+VITE│
└──────────────────────────────────────────────────────────────────────┘
```

### Global chrome

```
left edge, ≥1280px          fixed HUD, ≥1024px
┌─┐                                          ┌───────────────┐
│▪│ /challenge  ← rotated 90°, 10px mono     │ SESSION       │
│ │ /verify        active = --amber          └───────────────┘
│ │ /scopes        marker square slides
└─┘ …
```

---

## 3. Plan review — what was generic, and what I changed

The brief demands I check my own plan for anything I would produce for *any* portfolio.
Five things failed that test on the first pass:

1. **Skills as a chip cloud.** My first version was a plain wrapped tag grid — that is the
   default AI portfolio skills section. **Changed:** chips are OAuth scopes with a leading `+`
   grant glyph, grouped under `scope:*` claim keys, with a `GRANTED` stamp that fires when a
   group finishes populating, and `scope:security` promoted to first + `PRIMARY`. Filtering
   desaturates instead of removing, so the grid never reflows. The section now reads as a
   consent screen, not a tag list.

2. **A scroll progress bar.** I had a 3px bar at the top of the viewport. Every portfolio has
   one. **Changed:** deleted entirely. Progress is expressed *only* as clearance level in the
   HUD — the same information, but it means something in this concept. On <768px it survives
   as a 4px amber top rule because at that width the HUD panel cannot earn its space.

3. **Numbered section markers (`01 / 02 / 03`).** **Changed:** sections are addressed by real
   auth-flow paths — `/challenge → /verify → /scopes → /claims → /sessions → /resources →
   /audit → /handshake`. The path *is* the structure and it encodes the order of an actual
   authentication, which is the entire point of the concept.

4. **Timeline experience section.** A vertical dotted timeline with alternating cards is the
   single most templated block in this genre. **Changed:** experience is an *access log* on a
   pinned horizontal track. You scroll *through* the log. Employers are `ISSUER`, roles are
   what the session was granted for, tenure is `ISSUED`/`EXPIRES`, and the current job is a
   pulsing `● ACTIVE` status. The vertical-rail treatment is spent instead on `/audit`, where
   a log rail is literally correct.

5. **Hero: big name, one-line tagline, two buttons.** **Changed:** the hero is an identity
   challenge that resolves. The name arrives as scrambled hex and decodes; `STATUS: UNVERIFIED`
   in `--deny` flips to `VERIFIED` in `--mint`; that flip is what grants L1. The visitor is not
   greeted, they are *authenticated* — and the one `--deny` on the entire page is spent there.

Also removed before they reached the build: a "featured project" card with a thumbnail, a
stats row of invented numbers, and a generic footer nav. None are in the resume and none
belong here.

**Where boldness is spent:** the HUD, and only the HUD. Sections are hairlines, mono labels,
and one amber signal each. If a section already has a strong reveal, its children hold still.

---

## 4. Constraint checklist carried into the build

```
[x] plain JS/JSX only — zero .ts/.tsx, zero type annotations, no tsconfig, no @types/*
[x] no Next.js — no next/*, no SSR, no file routing
[x] client-side only, npm run build → static dist/
[x] no CMS, no DB, no API calls — content in src/data/*.js
[x] no emoji in UI
[x] no invented metrics: only 3.5+ yrs · 25–30% · 500+ · top 3 · 70/94/90
[x] no blog, testimonials, logo wall, client counts
[x] transform + opacity only; never width/height/top/left
[x] every ScrollTrigger killed on unmount; resize debounced
[x] prefers-reduced-motion → Lenis off, scrubs off, 200ms opacity fades, HUD frozen
```
