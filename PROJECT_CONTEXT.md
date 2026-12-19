# The Mosquito Project — Website Context

> Updated 2026-12-19 after integrating the supplied canvas-based `MosquitoHero.tsx` animation and field-notebook decorations.

## 1. Project objectives and status

The Mosquito Project is an anonymous, India-first initiative that wants to create curiosity and awareness about mosquitoes through science, questions and humour. The present site is an awareness landing page; it does not sell or explain a product, collect signups, or identify founders. Its current audience action is to share a prefilled mosquito question in WhatsApp.

The project handoff (`mosquito_project_context.md`) describes the wider communications direction: mission-first, humorous but scientifically credible, English and Hinglish content, and no public product reveal at this stage. The current website implements only the first landing-page phase.

**Implemented now:** responsive React landing page with a full-screen centered “The Mosquito Project” title, “Something is buzzing.” tagline and translucent “I’m interested” CTA. The hero uses the supplied `MosquitoHero.tsx` canvas animation exactly: a deterministic 52-mosquito desktop swarm or 26-mosquito mobile swarm, small varying sizes, gentle drift, pointer repulsion within `min(135px, 26% of width)`, and smooth return. Static field-note decorations from `field-notes/` add mosquito and wing illustrations, handwritten annotation and arrow, dotted flight path, olive glow, darker corners and subtle grain. These layers ignore pointer input. The current `MosquitoHero` observes reduced-motion, tab visibility and hero visibility; the old R3F swarm is no longer mounted on the homepage. Existing lower-page sections remain while the planned second image section awaits content direction.

**Not implemented yet:** GLB model asset, dedicated game mechanics/Mosquito Hunt, CO₂/host-cue visualization, GSAP, analytics, backend, signup/lead collection, social account links, deployment configuration, or automated tests.

## 2. Technology stack and versions

Versions below distinguish declared ranges in `package.json` from exact installed resolutions recorded by `package-lock.json` and observed in `npm ls --depth=0`.

| Package | Declared | Installed |
| --- | --- | --- |
| React | `^19.3.1` | `19.3.1` |
| React DOM | `^19.3.1` | `19.3.1` |
| Three.js (`three`) | `^0.187.0` | `0.187.0` |
| React Three Fiber | `^9.8.2` | `9.8.2` |
| React Three Drei | `^10.7.9` | `10.7.9` |
| Vite | `^8.4.4` | `8.4.4` |
| TypeScript | `^7.0.2` | `7.0.2` |
| Tailwind CSS | `^4.2.4` | `4.3.5` |
| `@tailwindcss/vite` | `^4.2.4` | `4.3.5` |
| `@vitejs/plugin-react` | `^6.0.2` | `6.3.1` |
| `@types/react` | `^19.3.4` | `19.3.4` |
| `@types/react-dom` | `^19.2.3` | `19.3.0` |
| `@types/three` | `^0.187.0` | `0.187.0` |

Other implementation technologies: HTML, CSS, inline SVG. Fiber 9 pairs with React 19; the installed Fiber version and Drei peer range support the existing React 19 line. `package-lock.json` is lockfile version 3. `node_modules/` is installed locally.

## 3. Relevant repository structure

```text
.
├── index.html                   # Minimal Vite shell, SEO/social metadata, font links
├── package.json                 # Dependencies and npm scripts
├── package-lock.json            # Exact dependency resolution
├── vite.config.ts               # Vite, React and Tailwind plugins
├── tsconfig.json                # TypeScript project references
├── tsconfig.app.json            # Strict browser/app TypeScript options
├── tsconfig.node.json           # Strict Vite config TypeScript options
├── README.md                    # Setup and architecture notes
├── PROJECT_CONTEXT.md           # This handoff document
├── mosquito_project_context.md  # Earlier project and content-strategy handoff
├── styles.css                   # Pre-migration stylesheet; currently unreferenced
├── .gitignore                   # Generated files and environment files
├── public/
│   └── mosquito-mark.svg        # SVG favicon and current Open Graph image
├── src/
│   ├── App.tsx                  # Page sections and small React components
│   ├── main.tsx                 # React mount and global stylesheet import
│   ├── styles.css               # Tailwind import plus current brand stylesheet
│   ├── vite-env.d.ts            # Vite client type declarations
│   ├── experiences/
│   │   └── mosquito-hero/
│   │       ├── MosquitoHero.tsx      # Current supplied 2D canvas swarm
│   │       ├── MosquitoScene.tsx     # Legacy, no longer mounted R3F scene
│   │       ├── MosquitoController.tsx # Legacy R3F swarm controller
│   │       ├── usePointerTracking.ts # Legacy R3F pointer tracking
│   │       └── mosquitoConfig.ts     # Legacy R3F scene and swarm constants
│   └── three/                       # Legacy procedural model, not used by current hero
│       └── models/
│           └── mosquito/
│               ├── MosquitoModel.tsx      # Legacy procedural geometry
│               ├── MosquitoAnimation.tsx  # Legacy useFrame motion
│               └── mosquitoTypes.ts       # Rig and coordinate types
└── dist/                        # Generated Vite build output (present in snapshot)
    ├── index.html
    ├── mosquito-mark.svg
    └── assets/                  # Hashed CSS and JS bundles
```

`node_modules/` is present but omitted above because it is installed package contents, not project source. No `AGENTS.md`, test directory, external image/model/audio directory, CI workflow or deployment manifest was found. `.gitignore` excludes `node_modules/`, `dist/`, `.env*` (except `.env.example`), logs, `.DS_Store`, `.vite/`, coverage and TypeScript build-info files. `dist/` is generated output, not source.

The root `styles.css` is byte-for-byte identical to the rules in `src/styles.css` after removing its Tailwind import. The app imports only `src/styles.css`; the root stylesheet is a leftover from the static version and is not linked by the current app.

## 4. Architecture and component hierarchy

The page is currently a single `App.tsx` module split into small, file-local function components. There is no router or global state.

```text
main.tsx
└── StrictMode
    └── App
        ├── main#top
        │   ├── Hero
        │   │   ├── FieldNotes (static decorative layer)
        │   │   ├── Centered project name, tagline and CTA
        │   │   └── MosquitoHero → transparent 2D canvas → seeded swarm
        │   ├── Manifesto
        │   ├── Questions (maps a local string array)
        │   └── Invitation
        └── Footer
            └── Wordmark
```

The app mounts through `createRoot` in `src/main.tsx`; the file throws if `#root` is missing. `Wordmark` is reused in the footer. `Questions` renders its three rows from a local array with stable string keys. `Hero` mounts the independent `MosquitoHero` experience; the existing lower page sections remain static JSX pending the later image-section direction.

## 5. Landing-page sections and current behavior

1. **Homepage hero:** full-screen seeded swarm around the centered “The Mosquito Project” name, “Something is buzzing.” tagline and “I’m interested” CTA. The supplied component draws 52 tiny mosquitoes on desktop and 26 on mobile. They drift gently; nearby insects repel from the pointer and ease back toward their starting points. The CTA scrolls to the existing invitation. “Project” keeps the existing lime accent.
2. **Current lower content (temporary):** the existing manifesto, questions and invitation are still present below the hero. The intended second section will use images showing mosquito impacts; its content and imagery are deferred until the user shares them.
3. **Footer:** repeat wordmark, mission sentence and tagline/year.

## 6. Design system and visual identity

The visual identity follows the earlier proposed editorial palette. CSS custom properties in `src/styles.css` are the source of truth:

```css
:root {
  --ink: #202820;   /* Mosquito Black */
  --paper: #f8f6f0; /* Off-white */
  --lime: #d8f344;  /* Electric Lime */
  --muted: #e9ebd9; /* Muted Lime */
  --line: rgba(32, 40, 32, .2);
  --mono: "DM Mono", monospace;
  --sans: "Space Grotesk", sans-serif;
}
```

Space Grotesk is used for display/supporting sans text; DM Mono is used for small labels and metadata. Both load from Google Fonts in `index.html`, with generic CSS fallbacks if unavailable. Headings use tight tracking and line height; small labels use uppercase monospaced text and letter spacing. The layout uses flat fields, thin borders, large editorial typography and a hand-drawn 2D mosquito swarm with static scientific illustrations.

The icon/favicon is a dark circle with a lime “M”. The redesigned hero uses a seeded canvas swarm and static field-notebook illustrations, with the brand name centered and “Project” in lime. The invitation section still uses a lime field and a rotated circular word stamp.

## 7. Animations and interactive elements

The current `MosquitoHero.tsx` uses one transparent 2D canvas. A fixed-seed placement creates 52 mosquitoes when the viewport is at least 760 px wide and 26 otherwise. Their size factor ranges from `0.38` to `0.85`; their wings, body and legs are drawn in Canvas 2D. Each follows a gentle deterministic sinusoidal drift. Pointer repulsion uses radius `min(135px, width × 0.26)`, force `(radius - distance) × 0.84`, and a response interpolation of `0.23`. Return uses interpolation `0.065`. Click does not add a separate animation. Touch input is pointer-driven and releases on pointer-up/cancel. The old R3F controller, config and procedural model files remain in the tree but are no longer imported by the page.

The only motion-related styling is native smooth anchor scrolling, disabled for reduced-motion users:

```css
html { scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}
```

`MosquitoHero` owns the canvas animation in a `useEffect`. A seeded swarm is recreated on canvas resize. The animation uses `requestAnimationFrame` and stops for reduced motion, hidden tabs, or when the hero leaves the viewport. Pointer events attach to the `.hero`, while the canvas and field-note decorations use `pointer-events: none`; the CTA remains clickable. The swarm positions and velocities are held in a local array, not React state.

## 8. State management and event handling

No global state manager is present or needed. The canvas animation keeps positions and velocities in a local array and redraws directly per animation frame. The questions list remains a constant array; the remaining lower-page links are ordinary `<a>` links.

No global state manager or game-specific state is used.

## 9. Assets and locations

- `public/mosquito-mark.svg`: favicon and current `og:image`; hand-authored SVG “M” mark.
- `src/experiences/mosquito-hero/MosquitoHero.tsx`: active transparent canvas swarm copied from the supplied root component.
- `field-notes/`: `FieldNotes.tsx`, static illustration assets and decorative styling.
- `src/experiences/mosquito-hero/MosquitoScene.tsx`, `MosquitoController.tsx`, `mosquitoConfig.ts`, and `src/three/models/mosquito/`: legacy R3F implementation, no longer mounted by the homepage.
- `src/styles.css`: visual system and responsive rules.
- Google Fonts are externally loaded by stylesheet URL; font files are not checked into the repository.
- No audio or GLTF/GLB model is used by the current homepage.

## 10. Important implementation snippets

### Tailwind and Vite plugins (`vite.config.ts`)

```ts
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

`src/styles.css` starts with `@import "tailwindcss";`, then the page’s hand-authored CSS. The current visual rules are primarily custom CSS; no Tailwind configuration file or `@theme` extension is present.

### App assembly (`src/App.tsx`)

```tsx
export default function App() {
  return <>
    <Header />
    <main id="top">
      <Hero />
      <Manifesto />
      <Questions />
      <Invitation />
    </main>
    <Footer />
  </>;
}
```

### WhatsApp share (`src/App.tsx`)

```tsx
<a
  className="button button-dark"
  href="https://wa.me/?text=Small%20insect.%20Big%20problem.%20What%E2%80%99s%20your%20most%20mosquito%20moment%3F"
  target="_blank"
  rel="noopener noreferrer"
>
  Start a conversation
</a>
```

This is a share intent, not a feedback channel to The Mosquito Project.

### TypeScript strictness (`tsconfig.app.json`)

The app enables `strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, and `noUncheckedSideEffectImports`; it targets ES2022 with DOM types and bundler module resolution.

### Frame animation (`src/three/models/mosquito/MosquitoAnimation.tsx`)

```tsx
useFrame((_, delta) => {
  timeRef.current += Math.min(delta, 0.05);
  const time = timeRef.current;
  if (root) root.position.y = Math.sin(time * motion.hoverSpeed) * motion.hoverHeight;
  if (leftWing) leftWing.rotation.x = Math.sin(time * motion.wingSpeed) * motion.wingAmplitude;
  if (rightWing) rightWing.rotation.x = -Math.sin(time * motion.wingSpeed) * motion.wingAmplitude;
});
```

The component also makes small body, abdomen, antenna and leg adjustments. Position and flight orientation are applied by the parent `MosquitoController`, not this model-local animation.

## 11. Desktop and mobile responsiveness

The hero fills the viewport (`100svh`) so the full first section is visible on initial load. Its centered heading and full-bleed mosquito field scale to the viewport. The manifesto and questions sections use CSS grids. Main horizontal padding is generally `10vw`.

At `max-width: 760px`, the header and hero spacing shrink; the art is shifted and faded behind the text, and manifesto/questions grids collapse to one column. Invitation and footer spacing/type scale down; question rows use narrower number/text columns. Touch taps use the same click handler and screen-space hit test as mouse clicks. No pointer event is prevented and there is no overlay, so native mobile scrolling remains available. Flight bounds derive from the active perspective camera and canvas size.

The page respects `prefers-reduced-motion` for smooth scrolling and renders a still swarm in reduced-motion mode. The canvas and decorative layers ignore pointer input, so they do not capture scrolling or CTA clicks. The animation pauses outside the hero viewport and while the browser tab is hidden. The centered hero has not yet been visually reviewed in a browser.

## 12. Build and deployment configuration

NPM scripts in `package.json`:

```json
{
  "dev": "vite",
  "build": "tsc -b && vite build",
  "typecheck": "tsc -b --pretty",
  "preview": "vite preview"
}
```

`index.html` is the minimal Vite entry shell with title, description, Open Graph title/description/image, theme color, favicon and Google Fonts. Vite writes a static production build to `dist/`. The hero scene remains dynamically split, and no dependencies were added for this simplification. The scene is loaded soon after initial render because the hero is above the fold. Vite warns that the Three.js scene chunk exceeds 500 KB minified. No deployment provider, custom `base`, CI/CD, domain, canonical URL, `og:url`, sitemap or robots file is configured. The Open Graph image is a relative path to the square SVG favicon, so preview behavior on social platforms should be checked once the production domain is known.

Commands:

```sh
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

After this phase, `npm run typecheck` and `npm run build` both passed. No test script or test suite is present.

## 13. Known issues and technical limitations

- Root `styles.css` is a duplicate, unreferenced copy of `src/styles.css` without the Tailwind import. It can confuse future edits; the app uses `src/styles.css`.
- Git is initialized on `main` and tracks `origin/main`; simplification edits are currently uncommitted. Installed `node_modules/` and generated `dist/` exist in this workspace.
- The Vite dev server started successfully in the previous simplification pass, but browser access was unavailable. The 64-mosquito spread and its random flight, hover/click ripple interactions have not been checked visually or interactively in a browser.
- A previous browser review logged a Three.js warning that `THREE.Clock` is deprecated in favor of `THREE.Timer`, plus React DevTools and browser-extension messages. Model motion now accumulates a clamped frame delta; versions were not changed solely to suppress a dependency-side warning.
- The pre-change visual baseline was captured at desktop size. The mobile preview was captured after implementation, so there is no original mobile screenshot for direct before/after comparison.
- Fonts require a network connection to Google Fonts; fallback fonts are available but will look different.
- Open Graph image is the favicon mark rather than a dedicated social card; no production URL is configured.
- The WhatsApp action is generic and shares a question with a contact chosen by the visitor; it does not collect audience responses.
- There is no analytics, privacy/cookie handling, content management, backend, subscriber list or social profile link.
- There are no tests, lint script or automated accessibility checks.
- The procedural specimen is recognizable but intentionally stylized and geometry-based, not a photorealistic mosquito. A licensed, high-quality GLB may improve anatomical detail later.
- The scene bundle is relatively large and triggers Vite’s 500 KB minified chunk warning. It is split from the app entry but fetched immediately because the hero is visible on page load.
- Hover and click ripple feel has not been calibrated in a live browser.
- No simulation or game, adaptive quality tiers beyond a DPR cap, audio, or custom model/texture resource pipeline is implemented.

## 14. Phase I migration decisions

- Retained the existing public landing-page content and visual identity instead of replacing it with a generic startup template.
- Migrated the static page into React components and kept the original page hierarchy in a single `src/App.tsx` file because the scope is still small.
- Kept the original inline SVG as a lightweight fallback and added the procedural 3D model as a replaceable first implementation.
- Added Vite, strict TypeScript, Tailwind CSS v4 via the official Vite plugin, a favicon and basic Open Graph metadata.
- Added `README.md` with local commands and future architecture notes.
- Deferred Three.js/R3F/Drei/GSAP during Phase I to keep the original landing page lightweight.
- Phase I passed `typecheck` and production build before this next phase began.

## 15. Current hero implementation

The current `src/experiences/mosquito-hero/MosquitoHero.tsx` is copied verbatim from the user-supplied root `MosquitoHero.tsx`. It draws the mosquito swarm into a transparent 2D canvas. The deterministic layout creates 52 mosquitoes at widths of 760 px and above, and 26 below 760 px. Each mosquito has a seeded size from `0.38` to `0.85`, body angle, horizontal direction and drift phase. Its appearance is drawn with Canvas 2D paths.

Pointer repulsion and motion remain exactly as in the supplied component: the influence radius is `min(135px, width × 0.26)`, the outward push is `(radius - distance) × 0.84`, and the velocity interpolation factor is `0.23` while repelling and `0.065` while returning. The animation draws on `requestAnimationFrame`; it stops for reduced motion, hidden tabs and when the hero is outside the viewport. The transparent canvas does not intercept CTA or page input. The previous Three.js/R3F implementation files remain in the repository but are no longer imported by the page or included in the build bundle.

The title, tagline, translucent CTA, field-note decorations, manifesto, questions, invitation and footer remain in `App.tsx` and the existing stylesheets. The CTA points to the existing invitation section.

## 16. Verification status

`npm run build` and `git diff --check` passed after the supplied component was integrated. The production build no longer emits a separate Three.js mosquito scene chunk. Browser interaction verification on desktop and mobile could not be completed in this environment: Vite could not bind a local port (`listen EPERM`), and the browser access host was unavailable. Source inspection confirms that pointer events are attached to `.hero`, the canvas and decorative layers have `pointer-events: none`, and the existing CTA target remains `#invite`.

## 17. Git branch and working-tree state

The current branch is `homepage-redesign`; do not merge these changes into `main`. The current implementation and handoff updates are uncommitted. A user-supplied root `MosquitoHero.tsx`, the `field-notes/` assets and an unrelated `Neon Mosquito Crosshair Emblem.png` are untracked; preserve the unrelated image. `dist/` output is ignored.

---

This handoff intentionally summarizes website implementation and public-facing goals. Consult `mosquito_project_context.md` for the broader content-strategy handoff; it contains internal project context beyond the current site implementation.
