# The Mosquito Project — Website Context

> Repository snapshot prepared 2026-12-16. This document describes the files present in this workspace. Planned interactive experiences are identified as plans, not as existing functionality.

## 1. Project objectives and status

The Mosquito Project is an anonymous, India-first initiative that wants to create curiosity and awareness about mosquitoes through science, questions and humour. The present site is an awareness landing page; it does not sell or explain a product, collect signups, or identify founders. Its current audience action is to share a prefilled mosquito question in WhatsApp.

The project handoff (`mosquito_project_context.md`) describes the wider communications direction: mission-first, humorous but scientifically credible, English and Hinglish content, and no public product reveal at this stage. The current website implements only the first landing-page phase.

**Implemented now:** responsive React landing page, custom SVG fallback, animated procedural Three.js mosquito in a React Three Fiber hero canvas, editorial copy and visual styling, section navigation, WhatsApp share link, basic metadata and favicon. The 3D scene is dynamically imported, capped to a device pixel ratio of 1.4, and paused when outside the viewport or when the browser tab is hidden.

**Not implemented yet:** GLB model asset, free flight, cursor response/evasion, swatting, game mechanics, Mosquito Hunt, CO₂/host-cue visualization, GSAP, analytics, backend, signup/lead collection, social account links, deployment configuration, or automated tests.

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
│   │       ├── MosquitoHero.tsx      # Lazy scene wrapper, fallback and visibility handling
│   │       ├── MosquitoScene.tsx     # Transparent R3F canvas and lighting
│   │       ├── MosquitoFallback.tsx  # Retained inline SVG
│   │       └── mosquitoConfig.ts     # Scene and motion settings
│   └── three/
│       └── models/
│           └── mosquito/
│               ├── MosquitoModel.tsx      # Procedural mosquito geometry and rig refs
│               ├── MosquitoAnimation.tsx  # useFrame procedural motion
│               └── mosquitoTypes.ts       # Rig and coordinate types
└── dist/                        # Generated Vite build output (present in snapshot)
    ├── index.html
    ├── mosquito-mark.svg
    └── assets/                  # Hashed CSS and JS bundles
```

`node_modules/` is present but omitted above because it is installed package contents, not project source. No `AGENTS.md`, test directory, external image/model/audio directory, CI workflow, deployment manifest, or local Git metadata was found. `.gitignore` excludes `node_modules/`, `dist/`, `.env*` (except `.env.example`), logs, `.DS_Store`, `.vite/`, coverage and TypeScript build-info files. `dist/` is generated output, not source.

The root `styles.css` is byte-for-byte identical to the rules in `src/styles.css` after removing its Tailwind import. The app imports only `src/styles.css`; the root stylesheet is a leftover from the static version and is not linked by the current app.

## 4. Architecture and component hierarchy

The page is currently a single `App.tsx` module split into small, file-local function components. There is no router or global state.

```text
main.tsx
└── StrictMode
    └── App
        ├── Header
        │   └── Wordmark
        ├── main#top
        │   ├── Hero
        │   │   └── MosquitoHero
        │   │       ├── SVG fallback (loading, reduced motion, WebGL failure)
        │   │       └── lazy MosquitoScene
        │   │           └── Canvas → MosquitoModel → MosquitoAnimation
        │   ├── Manifesto
        │   ├── Questions (maps a local string array)
        │   └── Invitation
        └── Footer
            └── Wordmark
```

The app mounts through `createRoot` in `src/main.tsx`; the file throws if `#root` is missing. `Wordmark` is reused in the header and footer. `Questions` renders its three rows from a local array with stable string keys. `Hero` mounts the independent `MosquitoHero` experience; other page sections remain static JSX.

## 5. Landing-page sections and current behavior

1. **Header:** project mark/wordmark links to `#top`; “Why mosquitoes?” links to `#why`.
2. **Hero:** “Small insect. Big problem.” headline; invitation copy; in-page link to the manifesto; CSS orbit rings, figure annotations, and an animated procedural 3D mosquito specimen. The section is labelled “An open question, India”. The original SVG remains as fallback.
3. **Manifesto / idea (`#why`):** explains the normalized household mosquito problem and the initiative’s science/curiosity/experimentation approach; link goes to `#questions`.
4. **Questions (`#questions`):** three prompts about bite preference, what works, and understanding before solutions. These are informational rows, not clickable cards.
5. **Invitation:** asks visitors about their “mosquito moment”. The action opens `https://wa.me/` with a prefilled message. It does not submit content to the project or open a project-owned WhatsApp account.
6. **Footer:** repeat wordmark, mission sentence and tagline/year.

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

Space Grotesk is used for display/supporting sans text; DM Mono is used for small labels and metadata. Both load from Google Fonts in `index.html`, with generic CSS fallbacks if unavailable. Headings use tight tracking and line height; small labels use uppercase monospaced text and letter spacing. The layout uses flat fields, thin borders, large editorial typography and a custom SVG rather than stock imagery or cards.

The icon/favicon is a dark circle with a lime “M”. The hero uses a hand-drawn line-art mosquito, lime orbit rings and small figure captions. The invitation section uses a lime field and a rotated circular word stamp.

## 7. Animations and interactive elements

The hero uses React Three Fiber’s `useFrame` to animate wing articulation, slight vertical hover, body roll/yaw, abdomen sway, antenna movement and leg sway. Motion values are centralized in `src/experiences/mosquito-hero/mosquitoConfig.ts`. The animation is contained within the specimen circle; there is no free flight, cursor/touch tracking, evasion, swat behavior, audio or game logic. GSAP and physics are not used.

The only motion-related styling is native smooth anchor scrolling, disabled for reduced-motion users:

```css
html { scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}
```

Functional interactions are standard anchors (in-page navigation and the external WhatsApp share URL). `MosquitoHero` has small React state for reduced-motion preference, IntersectionObserver visibility, and browser tab visibility; these values control the SVG fallback and whether the R3F render loop runs. Animation itself mutates Three.js refs within `useFrame`, not React state. There are no forms, game timers, browser storage or event-driven simulation.

## 8. State management and event handling

No global state manager is present or needed. `MosquitoHero` uses local state/effects to observe reduced-motion, viewport intersection and document visibility. `MosquitoAnimation` reads frame time and mutates refs without causing React rerenders. The questions list is derived from a constant array; navigation and sharing remain ordinary `<a>` links.

For later experiences, keep game/science rules separate from rendering and use local component state for transient UI (score, timer, controls) unless a genuinely cross-experience need appears. The current code has no shared state abstraction to preserve.

## 9. Assets and locations

- `public/mosquito-mark.svg`: favicon and current `og:image`; hand-authored SVG “M” mark.
- `src/experiences/mosquito-hero/MosquitoFallback.tsx`: original inline 420×420 SVG mosquito used for loading, reduced-motion and rendering fallback.
- `src/three/models/mosquito/MosquitoModel.tsx`: procedural geometry for head, thorax, segmented abdomen, six legs, two veined translucent wings, antennae, eyes and proboscis. No external model/image is used.
- `src/experiences/mosquito-hero/mosquitoConfig.ts`: palette, motion parameters, camera placement and DPR cap.
- `src/styles.css`: visual system and responsive rules.
- Google Fonts are externally loaded by stylesheet URL; font files are not checked into the repository.
- No audio, textures, photos or GLTF/GLB models are present.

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
useFrame(({ clock }) => {
  const time = clock.elapsedTime;
  if (root) root.position.y = Math.sin(time * mosquitoMotion.hoverSpeed) * mosquitoMotion.hoverHeight;
  if (leftWing) leftWing.rotation.x = Math.sin(time * mosquitoMotion.wingSpeed) * mosquitoMotion.wingAmplitude;
  if (rightWing) rightWing.rotation.x = -Math.sin(time * mosquitoMotion.wingSpeed) * mosquitoMotion.wingAmplitude;
});
```

The actual component also makes small root/body, abdomen, antenna and leg adjustments from the centralized config.

## 11. Desktop and mobile responsiveness

Desktop styles are the defaults in `src/styles.css`. The hero has a `min-height: 650px`, a viewport-derived height capped at 900px, and a two-column illustration/text composition. The manifesto and questions sections use CSS grids. Main horizontal padding is generally `10vw`.

At `max-width: 760px`, the header and hero spacing shrink; the hero becomes at least 690px tall, the art is shifted and faded behind the text, and manifesto/questions grids collapse to one column. Invitation and footer spacing/type scale down; question rows use narrower number/text columns. No separate mobile JavaScript or touch interaction is required for the existing links.

The page respects `prefers-reduced-motion` for smooth scrolling, and the hero switches to the retained static SVG when reduced motion is requested. The R3F canvas also provides its own fallback and is wrapped in an error boundary. `IntersectionObserver` pauses rendering outside the hero viewport, and `visibilitychange` pauses while the tab is hidden. The CSS sets the canvas to ignore pointer input, so it does not capture scrolling or selection. DPR is capped at 1.4. Chrome DevTools device emulation at 400×596 was visually reviewed; headline and CTA remained readable while the specimen stayed behind the CTA/artwork area.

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

`index.html` is the minimal Vite entry shell with title, description, Open Graph title/description/image, theme color, favicon and Google Fonts. Vite writes a static production build to `dist/`. The app entry bundle is around 229 KB minified / 72 KB gzip; the dynamically split scene bundle is around 922 KB minified / 243 KB gzip. Because the hero is above the fold, the deferred scene is fetched soon after initial render on a normal visit. Vite emits a warning for the scene chunk exceeding 500 KB minified. No deployment provider, custom `base`, CI/CD, domain, canonical URL, `og:url`, sitemap or robots file is configured. The Open Graph image is a relative path to the square SVG favicon, so preview behavior on social platforms should be checked once the production domain is known.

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
- There is a `.gitignore`, but no local Git repository metadata was found. Installed `node_modules/` and generated `dist/` exist in this workspace.
- A desktop screenshot and 400×596 Chrome device preview were reviewed. DevTools showed no application runtime errors; it logged a Three.js warning that `THREE.Clock` is deprecated in favor of `THREE.Timer`, plus React DevTools and browser-extension messages.
- The pre-change visual baseline was captured at desktop size. The mobile preview was captured after implementation, so there is no original mobile screenshot for direct before/after comparison.
- Fonts require a network connection to Google Fonts; fallback fonts are available but will look different.
- Open Graph image is the favicon mark rather than a dedicated social card; no production URL is configured.
- The WhatsApp action is generic and shares a question with a contact chosen by the visitor; it does not collect audience responses.
- There is no analytics, privacy/cookie handling, content management, backend, subscriber list or social profile link.
- There are no tests, lint script or automated accessibility checks.
- The procedural specimen is recognizable but intentionally stylized and geometry-based, not a photorealistic mosquito. A licensed, high-quality GLB may improve anatomical detail later.
- The scene bundle is relatively large (about 243 KB gzip) and triggers Vite’s 500 KB minified chunk warning. It is split from the app entry but fetched immediately because the hero is visible on page load.
- No simulation or game, adaptive quality tiers beyond a DPR cap, audio, or custom model/texture resource pipeline is implemented.

## 14. Phase I migration decisions

- Retained the existing public landing-page content and visual identity instead of replacing it with a generic startup template.
- Migrated the static page into React components and kept the original page hierarchy in a single `src/App.tsx` file because the scope is still small.
- Kept the original inline SVG as a lightweight fallback and added the procedural 3D model as a replaceable first implementation.
- Added Vite, strict TypeScript, Tailwind CSS v4 via the official Vite plugin, a favicon and basic Open Graph metadata.
- Added `README.md` with local commands and future architecture notes.
- Deferred Three.js/R3F/Drei/GSAP during Phase I to keep the original landing page lightweight.
- Phase I passed `typecheck` and production build before this next phase began.

## 15. Phase II-A / II-B implementation and remaining integration points

The hero uses a transparent R3F Canvas inside the existing `.hero-art` element. HTML/CSS continue to render both orbital rings and the two editorial annotations. `MosquitoHero.tsx` dynamically imports `MosquitoScene.tsx`; its Suspense fallback is the original SVG. Reduced motion also selects the static SVG, while Canvas fallback and a React error boundary handle unsupported WebGL/rendering failures. `MosquitoScene` caps DPR, uses low-power WebGL, and receives visibility state as `frameloop="always" | "never"`.

The procedural model is in `src/three/models/mosquito/MosquitoModel.tsx`. It has separate articulated refs for root, wings, abdomen, antennae and legs. `MosquitoAnimation.tsx` contains the `useFrame` updates, and `mosquitoConfig.ts` is the source for motion and camera parameters. The model is a component boundary that can be replaced with a GLTF-backed implementation without changing the surrounding hero layout.

Potential future improvements, not implemented in this phase:

1. Replace or augment the stylized procedural shape with a properly licensed, more anatomically detailed GLB; keep the current SVG for reduced-motion, loading and failure fallback.
2. Review the 922 KB minified / 243 KB gzip scene chunk and consider dependency-level splitting or a smaller model pipeline if mobile load time is too high.
3. Add the Mosquito Hunt as a separate `src/experiences/mosquito-hunt/` module with game rules separated from R3F rendering and UI.
4. Add the host-cue/CO₂ educational visualization as `src/experiences/co2-simulation/`, with explanatory copy and controls outside the canvas. Label it as a simplified educational visualization, not a validated predictive simulation; avoid product advertising or efficacy claims.

The present component boundary is `MosquitoHero`; `MosquitoScene` owns Canvas/camera/lights, while `MosquitoModel` owns only model construction. `Hero` remains the section-level integration point. Future sections can be inserted between `Questions` and `Invitation` without changing the hero.

## 16. Git branch and working-tree state

The project directory is **not a Git repository**: `git status --short --branch` and `git branch --show-current` return “fatal: not a git repository”. Therefore, the branch name and tracked/uncommitted change state cannot be determined from this workspace. A `.gitignore` is present; no `git init` or baseline commit was performed. The files listed above are present on disk; do not interpret them as committed or clean.

---

This handoff intentionally summarizes website implementation and public-facing goals. Consult `mosquito_project_context.md` for the broader content-strategy handoff; it contains internal project context beyond the current site implementation.
