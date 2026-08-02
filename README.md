# CLEARANCE

Personal site for **Yousuf Adnan Sk., Senior Full Stack Engineer**.

The page behaves like an authenticated session. A visitor arrives unauthenticated; a persistent
HUD tracks a live session token, a TTL countdown, the current scope, and a **clearance level that
rises L0 → L8 as they scroll**. Sections are auth events, not chapters:

```
/challenge → /verify → /scopes → /claims → /sessions → /resources → /audit → /handshake
```

The theme is not decoration. Identity and access — SSO, OIDC, OAuth 2.0, JWT, LDAP, RBAC,
IBM ISAM, Ping Identity, Redis session management, strict multi-tenant isolation — is the actual
spine of the work this site describes.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # → static dist/
npm run preview    # serve dist/ at http://localhost:4173
```

Node 20+ recommended (built and verified on Node 24).

---

## Before you deploy — one find-and-replace

Open Graph and Twitter card images must be **absolute** URLs, so three files carry a placeholder
origin. Replace `https://your-domain.com` with your real deployed origin in:

```
index.html            canonical, og:url, og:image, twitter:image, JSON-LD url/image
public/sitemap.xml    <loc>
public/robots.txt     Sitemap:
```

Nothing else is environment-specific.

---

## Stack

```
React 19 + Vite 6      plain JavaScript / JSX — no TypeScript anywhere
Tailwind CSS 4         tokens declared with @theme in src/styles/globals.css
GSAP 3 + ScrollTrigger pinning, scrubbed timelines, the horizontal session track
CustomEase             the two named eases, matched exactly to the CSS cubic-béziers
Lenis                  smooth scroll, lerp 0.085, driven from the GSAP ticker
Motion                 component enter/exit (HUD collapse, mobile panel, collapsibles)
SplitType              per-line text masking
```

Client-side only. `npm run build` emits a static `dist/` that deploys to Netlify, Vercel static,
Cloudflare Pages or GitHub Pages with **zero server runtime**. No CMS, no database, no API calls.

Vite is a deliberate choice, not a default: Yousuf led the Create React App → Vite migration on the
John Hancock CSL monorepo, and this site is built the same way.

---

## Where to edit things

### Content

All copy lives in plain JS objects. No component hardcodes a sentence.

| File | Holds |
|---|---|
| `src/data/profile.js` | name, role, positioning line, summary, contact rows, the eight sections, verified attributes, the five signed claims |
| `src/data/skills.js` | the eight `scope:*` groups and every item in them |
| `src/data/experience.js` | the two session entries (employers) |
| `src/data/projects.js` | the three protected resources — highlights, tech stack rows, responsibilities, the 25–30% metric |
| `src/data/education.js` | education entries, leadership, the 500+ metric |

Bullets support one level of emphasis with `**double asterisks**`, rendered by
`src/lib/richText.jsx`. That is the entire markup vocabulary — deliberately.

**Adding or removing a section** means editing the `sections` array in `profile.js` and
`MAX_CLEARANCE` below it. The clearance ladder, the side rail, the mobile section list and the
HUD scope strings all read from that one array.

### The accent colour

One line. `src/styles/globals.css`:

```css
@theme {
  --color-amber: #e9a23b;   /* ← change this */
}
```

`--color-amber` is the workhorse: active states, focus rings, the HUD readout, counters, the audit
rail, the CTA. Everything else in the palette is structural and should not need to move.

If you do change it, re-check contrast — see the table below.

---

## Design tokens

Declared once in `src/styles/globals.css` under `@theme`, which means they exist simultaneously as
CSS custom properties (`var(--color-amber)`) and as Tailwind utilities (`text-amber`, `ease-snap`,
`duration-520`).

```
--color-vault    #0C1416   base, deep petrol ink, never pure black
--color-panel    #131F22   raised surfaces
--color-etch     #1E2E31   hairlines, 1px borders, corner brackets
--color-bone     #E8E2D6   primary text
--color-bone-dim #8A948F   metadata
--color-amber    #E9A23B   PRIMARY ACCENT
--color-copper   #B4552D   rules, hover strokes  ← never text, see below
--color-mint     #6FD2A8   GRANTED / verified states only
--color-deny     #D4553F   used exactly once, in the hero challenge

--ease-instrument  cubic-bezier(0.16, 1, 0.3, 1)
--ease-snap        cubic-bezier(0.65, 0, 0.35, 1)
--duration-fast 180ms · --duration-base 520ms · --duration-slow 900ms
```

### Contrast, measured

Computed from WCAG 2.1 relative luminance, not eyeballed:

| Token on `--vault` | Ratio | |
|---|---|---|
| `--bone` | 14.43 : 1 | AAA |
| `--mint` | 10.17 : 1 | AAA |
| `--amber` | 8.60 : 1 | AAA |
| `--bone-dim` | 5.96 : 1 | AA |
| `--deny` | 4.59 : 1 | AA |
| `--copper` | **3.80 : 1** | **fails — non-text only** |

`--copper` is therefore a **rules-and-borders token exclusively**: the claim card's hover edge, the
project tag outlines, the scrollbar thumb. It never carries a word. On `--panel` every passing
value above improves slightly, so nothing regresses inside cards.

---

## Fonts

Three faces, all self-hosted, **latin subset only**, in `public/fonts/`:

| Face | Role | File |
|---|---|---|
| Archivo Variable (`wdth` + `wght`) | display | `archivo-wdth-latin.woff2` |
| Martian Mono 400 / 600 | all metadata, labels, the HUD | `martian-mono-{400,600}-latin.woff2` |
| Inter Tight Variable | body | `inter-tight-wght-latin.woff2` |

The `.woff2` files come from the `@fontsource*` packages, which are kept in `devDependencies`
purely as the upstream source. They are declared by hand in `globals.css` rather than imported,
which buys two things: a genuine latin-only subset (the packaged stylesheets also ship cyrillic,
greek and vietnamese), and a stable unhashed URL so `index.html` can preload the display face.

**Archivo is the only preloaded font** — it carries the H1, which is the LCP element. The other two
must not compete with it for bandwidth. To update a face:

```bash
npm i -D @fontsource-variable/archivo@latest
cp node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2 \
   public/fonts/archivo-wdth-latin.woff2
```

---

## How the session mechanic works

`src/hooks/useScrollClearance.jsx` is the state machine.

- One ScrollTrigger per section. Whichever section owns the viewport centre is active.
- Clearance **tracks the active section**, so it rises scrolling down and narrows scrolling back
  up — the readout stays live in both directions. Only an *increase* fires the celebration (the
  120ms mint flash and the scope retype); going back down is silent, the way a session downgrade
  should be.
- **L1 is not granted by arriving at the hero.** It is granted by the hero's `UNVERIFIED → VERIFIED`
  flip at 1.3s. You have to be authenticated before you have any clearance at all.
- At `/handshake`, `docked` flips and the HUD flies from its corner to the centre of the closing
  panel, then hands off to the inline readout at `L8/8 FULL ACCESS GRANTED`.

The hero load sequence runs **once per browser session** (`sessionStorage`), has a Skip button,
and is bypassed entirely under `prefers-reduced-motion`.

---

## Accessibility

- `prefers-reduced-motion: reduce` is respected genuinely: **Lenis is never constructed**, every
  scrub and timeline is skipped rather than fast-forwarded, counters render their final values,
  reveals become 200ms opacity fades, and the HUD token stops mutating. Verified in headless
  Chrome with the media feature emulated — the page is calm and completely functional.
- One `<h1>`. Every `<section>` has `aria-labelledby`. Real `<button>` elements throughout.
- Visible amber focus ring, 2px with 2px offset, on everything focusable. Skip-to-content link.
- Verified: **36 focusable elements, 0 of them inside an `aria-hidden` subtree.**
- Content is in the DOM before JS runs; all animation is progressive enhancement.

### One considered deviation

The brief specifies `aria-hidden="true"` on the whole HUD. Taken literally that places a focusable
`<button>` (the collapse toggle) inside an aria-hidden subtree — a WCAG failure that would cost the
Accessibility-100 target the same brief asks for.

So the spirit is honoured precisely instead: **every readout string in the HUD is `aria-hidden`**
(nobody wants a mutating hex token announced), while the collapse control remains a real, labelled,
focusable button. The actual scroll progress is exposed through a visually-hidden `aria-live`
region in `ClearanceProvider`, which announces `"Clearance level N of 8. Section: …"`.

---

## Performance

```
dist/assets/index.js    81 KB gzipped   app + React
dist/assets/motion.js  100 KB gzipped   GSAP + Lenis + Motion + SplitType
                       ───────────────
                       181 KB gzipped   budget was 250 KB
```

The animation runtime is split into its own chunk so the shell can parse and paint the hero without
waiting on GSAP.

- `transform` and `opacity` only. Nothing animates `width`, `height`, `top` or `left`.
- The per-line reveal masks with a translated child inside an `overflow: hidden` wrapper — pure
  transform, no clip-path tween — and **reverts the SplitType split on completion**, so no wrapper
  soup is left in the DOM and resize re-flow stops being a problem.
- `will-change` is applied at tween start and stripped on completion (`withWillChange`, and inline
  in each timeline).
- Every ScrollTrigger is killed on unmount. The horizontal pin is registered through
  `gsap.matchMedia()`, so below 1024px — or under reduced motion — it is never created at all.
- Film grain is a pre-rasterised data-URI SVG, not a live `feTurbulence` filter on a full-screen
  element, which would re-run the filter on every paint.
- The hero name scrambles inside fixed geometry (each character's mono twin is absolutely
  positioned), so the load sequence contributes **zero CLS**.

---

## Responsive

| Width | Behaviour |
|---|---|
| ≥1280px | Full experience. Side rail with legible paths, corner HUD, horizontal session scroll, custom cursor. |
| 1024–1279px | Rail collapses to tick marks (labels stay in the accessibility tree). Session track still horizontal. |
| 768–1023px | HUD becomes a full-width top strip. Session history unpins and stacks. |
| <768px | Single column. No custom cursor, no pinning. HUD becomes a 4px amber top progress bar plus a tappable clearance chip that expands into the session readout **and** the section list. |

Verified with no horizontal overflow at 375px, 768px and 1440px.

---

## Project layout

```
index.html                  meta, OG, Twitter, JSON-LD Person, font preload
vite.config.js
tailwind.config.js          content sources only; tokens live in globals.css
PLAN.md                     the design plan — tokens, wireframes, what got revised and why
tools/og-image.html         source for public/og-image.png (regen steps in the file)
public/
├─ sk_yousuf_adnan_resume.pdf
├─ og-image.png             1200×630, the HUD at L8 on --vault
├─ favicon.svg
├─ robots.txt · sitemap.xml
└─ fonts/                   four latin-subset woff2
src/
├─ main.jsx                 registers GSAP, pins scroll to top, mounts React
├─ App.jsx                  section composition, Lenis, global chrome
├─ styles/globals.css       @font-face, @theme tokens, base, grain, reduced-motion
├─ components/
│  ├─ hud/SessionHUD.jsx            ← the signature element
│  ├─ nav/SideRail.jsx
│  ├─ sections/  Challenge · Verify · Scopes · Claims · Sessions · Resources · Audit · Handshake
│  └─ ui/        ScopeChip · Panel · CornerBrackets · Counter · MonoLabel · Cursor · Grain
├─ hooks/  useLenis.js · useScrollClearance.jsx · useReducedMotion.js · useSplitReveal.js
├─ data/   profile.js · skills.js · experience.js · projects.js · education.js
└─ lib/    gsap.js · richText.jsx
```

Every file is `.js` or `.jsx`. There is no TypeScript, no `tsconfig.json`, no `@types/*`, and no
`next` package anywhere in the tree.

`useScrollClearance` is `.jsx` rather than `.js` because it exports the provider component — the
brief allows either extension, and the file genuinely contains JSX.

---

## Deploying

Any static host. Build output is `dist/`.

| Host | Setting |
|---|---|
| Netlify | build `npm run build`, publish `dist` |
| Vercel | framework "Vite", output `dist` |
| Cloudflare Pages | build `npm run build`, output `dist` |
| GitHub Pages | push `dist/`; set `base` in `vite.config.js` if serving from a subpath |

Single page, no client router — no SPA rewrite rules needed.
