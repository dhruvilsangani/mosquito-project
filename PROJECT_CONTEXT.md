# The Mosquito Project — Website Context

> Updated 2026-12-16 after expanding the hero swarm to 18 mosquitoes. Browser interaction verification is limited as described below.

## 1. Project objectives and status

The Mosquito Project is an anonymous, India-first initiative that wants to create curiosity and awareness about mosquitoes through science, questions and humour. The present site is an awareness landing page; it does not sell or explain a product, collect signups, or identify founders. Its current audience action is to share a prefilled mosquito question in WhatsApp.

The project handoff (`mosquito_project_context.md`) describes the wider communications direction: mission-first, humorous but scientifically credible, English and Hinglish content, and no public product reveal at this stage. The current website implements only the first landing-page phase.

**Implemented now:** responsive React landing page, 18 small animated procedural mosquitoes in a React Three Fiber hero canvas, cursor repulsion on the nearest mosquito and spring return, click/tap disappearance and three-second respawn for an individual mosquito, section navigation, WhatsApp share link, metadata and favicon. The 3D scene is dynamically imported, capped to a device pixel ratio of 1.4, and paused when outside the viewport or when the browser tab is hidden. The page renders immediately; the 18 mosquitoes animate into view with a short stagger after the 3D scene loads. There is no static mosquito fallback drawing.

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
│   │       ├── MosquitoHero.tsx      # Lazy scene wrapper and visibility handling
│   │       ├── MosquitoScene.tsx     # Transparent R3F canvas and lighting
│   │       ├── MosquitoController.tsx # Bounded cursor repulsion and tap/click handling
│   │       ├── usePointerTracking.ts # Scoped window pointer/touch tracking
│   │       └── mosquitoConfig.ts     # Scene, motion, swarm positions and interaction constants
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

`node_modules/` is present but omitted above because it is installed package contents, not project source. No `AGENTS.md`, test directory, external image/model/audio directory, CI workflow or deployment manifest was found. `.gitignore` excludes `node_modules/`, `dist/`, `.env*` (except `.env.example`), logs, `.DS_Store`, `.vite/`, coverage and TypeScript build-info files. `dist/` is generated output, not source.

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
        │   │       ├── Staggered scale-in when the scene loads
        │   │       └── lazy MosquitoScene
        │   │           └── Canvas → MosquitoController → 18 × MosquitoModel → MosquitoAnimation
        │   ├── Manifesto
        │   ├── Questions (maps a local string array)
        │   └── Invitation
        └── Footer
            └── Wordmark
```

The app mounts through `createRoot` in `src/main.tsx`; the file throws if `#root` is missing. `Wordmark` is reused in the header and footer. `Questions` renders its three rows from a local array with stable string keys. `Hero` mounts the independent `MosquitoHero` experience; other page sections remain static JSX.

## 5. Landing-page sections and current behavior

1. **Header:** project mark/wordmark links to `#top`; “Why mosquitoes?” links to `#why`.
2. **Hero:** “Small insect. Big problem.” headline; invitation copy; in-page link to the manifesto; CSS orbit rings, figure annotations, and 18 small animated procedural mosquitoes distributed through the orbit. The page and existing artwork render immediately; after the 3D scene loads, mosquitoes appear in a brief staggered scale-in. They hover at separate positions. The closest one moves away smoothly when the mouse approaches, then gradually returns to its starting position. Clicking or tapping one gently scales it away, leaves it hidden for three seconds, then scales it back at its starting position. The section is labelled “An open question, India”. There is no static mosquito drawing fallback.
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

Space Grotesk is used for display/supporting sans text; DM Mono is used for small labels and metadata. Both load from Google Fonts in `index.html`, with generic CSS fallbacks if unavailable. Headings use tight tracking and line height; small labels use uppercase monospaced text and letter spacing. The layout uses flat fields, thin borders, large editorial typography and the procedural mosquito models rather than stock imagery or cards.

The icon/favicon is a dark circle with a lime “M”. The hero uses the procedural 3D mosquito swarm, lime orbit rings and small figure captions. The invitation section uses a lime field and a rotated circular word stamp.

## 7. Animations and interactive elements

`MosquitoAnimation` retains the existing wing articulation, slight vertical hover, body roll/yaw, abdomen sway, antenna movement and leg sway. `MosquitoController` renders 18 small instances of the existing model at fixed home positions. Each has a distinct stable starting angle in a narrow upright range, so their legs remain below them. The outer group does not rotate in response to cursor repulsion; only its position changes. Its `useFrame` loop applies a distance-scaled repulsion force to the nearest mosquito, spring return to that mosquito's home, velocity damping, speed limiting and soft camera-derived artwork bounds. Frame delta is clamped to 50 ms. A successful screen-space click/tap scales that mosquito down over `0.18 s`, holds it hidden for three seconds, then scales it back over `0.22 s` at its home with the same orientation. No behavior state machine, randomized movement, messages, particles, sound, game systems or physics engine remain.

The only motion-related styling is native smooth anchor scrolling, disabled for reduced-motion users:

```css
html { scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}
```

Functional page interactions remain standard anchors. `MosquitoHero` keeps local reduced-motion, viewport-intersection and tab-visibility state. `usePointerTracking` attaches passive window pointer/click/scroll/resize listeners without adding an overlay or preventing default behavior. It scopes tracking to `.hero-art` and ignores hero copy, footer, navigation and controls. The controller projects each mosquito to canvas pixels for individual click/tap hit tests and ray-projects a nearby mouse position into the camera plane. Each mosquito's position, velocity, visibility and respawn countdown are mutable refs updated in `useFrame`; there are no per-frame React updates.

## 8. State management and event handling

No global state manager is present or needed. `MosquitoAnimation` reads clamped frame deltas and mutates model refs. `MosquitoController` holds position, velocity, visibility and respawn time for each of the 18 insects in refs. The questions list remains a constant array; navigation and sharing remain ordinary `<a>` links.

No global state manager or game-specific state is used.

## 9. Assets and locations

- `public/mosquito-mark.svg`: favicon and current `og:image`; hand-authored SVG “M” mark.
- `src/experiences/mosquito-hero/MosquitoScene.tsx`: transparent R3F canvas, camera, lighting and controller mount.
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

The hero fills the viewport space below the header (`100svh - 82px` on desktop, `100svh - 68px` on mobile) so the full first section is visible on initial load. Its heading and circular mosquito artwork scale against viewport height on short screens; the CTA and footer have reserved space. The manifesto and questions sections use CSS grids. Main horizontal padding is generally `10vw`.

At `max-width: 760px`, the header and hero spacing shrink; the art is shifted and faded behind the text, and manifesto/questions grids collapse to one column. Invitation and footer spacing/type scale down; question rows use narrower number/text columns. Touch taps use the same click handler and screen-space hit test as mouse clicks. No pointer event is prevented and there is no overlay, so native mobile scrolling remains available. Flight bounds derive from the active perspective camera and canvas size.

The page respects `prefers-reduced-motion` for smooth scrolling. Suspense has no mosquito illustration fallback, so the orbit artwork remains visible while the 3D scene loads. The 18 mosquitoes scale into view with a brief stagger on initial mount. `IntersectionObserver` pauses rendering outside the hero viewport, and `visibilitychange` pauses while the browser tab is hidden. The CSS sets the canvas to ignore pointer input, so it does not capture scrolling or selection. DPR is capped at 1.4. Chrome DevTools device emulation at 400×596 was visually reviewed; headline and CTA remained readable while the specimen stayed behind the CTA/artwork area.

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
- The Vite dev server started successfully in the previous simplification pass, but browser access was unavailable. The 18-mosquito appearance and its repulsion/click/tap interactions have not been checked visually or interactively in a browser.
- A previous browser review logged a Three.js warning that `THREE.Clock` is deprecated in favor of `THREE.Timer`, plus React DevTools and browser-extension messages. Model motion now accumulates a clamped frame delta; versions were not changed solely to suppress a dependency-side warning.
- The pre-change visual baseline was captured at desktop size. The mobile preview was captured after implementation, so there is no original mobile screenshot for direct before/after comparison.
- Fonts require a network connection to Google Fonts; fallback fonts are available but will look different.
- Open Graph image is the favicon mark rather than a dedicated social card; no production URL is configured.
- The WhatsApp action is generic and shares a question with a contact chosen by the visitor; it does not collect audience responses.
- There is no analytics, privacy/cookie handling, content management, backend, subscriber list or social profile link.
- There are no tests, lint script or automated accessibility checks.
- The procedural specimen is recognizable but intentionally stylized and geometry-based, not a photorealistic mosquito. A licensed, high-quality GLB may improve anatomical detail later.
- The scene bundle is relatively large and triggers Vite’s 500 KB minified chunk warning. It is split from the app entry but fetched immediately because the hero is visible on page load.
- Click/tap hit testing approximates the visible mosquito with a small screen-space ellipse; it is not mesh-accurate raycasting and needs live browser calibration.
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

The hero uses a transparent R3F Canvas inside the existing `.hero-art` element. HTML/CSS continue to render both orbital rings and the two editorial annotations. `MosquitoHero.tsx` dynamically imports `MosquitoScene.tsx` with a null Suspense fallback. The 18 mosquitoes scale into view with a short stagger after loading. `MosquitoScene` caps DPR, uses low-power WebGL, and receives visibility/reduced-motion state as `frameloop="always" | "never"`.

The procedural model is in `src/three/models/mosquito/MosquitoModel.tsx`. It has separate articulated refs for root, wings, abdomen, antennae and legs. `MosquitoAnimation.tsx` contains the `useFrame` updates, and `mosquitoConfig.ts` is the source for motion and camera parameters. The model is a component boundary that can be replaced with a GLTF-backed implementation without changing the surrounding hero layout.

Potential future improvements, not implemented in this phase:

1. Replace or augment the stylized procedural shape with a properly licensed, more anatomically detailed GLB.
2. Review the 922 KB minified / 243 KB gzip scene chunk and consider dependency-level splitting or a smaller model pipeline if mobile load time is too high.
3. Add the Mosquito Hunt as a separate `src/experiences/mosquito-hunt/` module with game rules separated from R3F rendering and UI.
4. Add the host-cue/CO₂ educational visualization as `src/experiences/co2-simulation/`, with explanatory copy and controls outside the canvas. Label it as a simplified educational visualization, not a validated predictive simulation; avoid product advertising or efficacy claims.

The present component boundary is `MosquitoHero`; `MosquitoScene` owns Canvas/camera/lights, while `MosquitoModel` owns only model construction. `Hero` remains the section-level integration point. Future sections can be inserted between `Questions` and `Invitation` without changing the hero.

## 16. Simplified hero interaction

`MosquitoController.tsx` wraps the existing procedural `MosquitoModel` in a separate outer group. The model geometry and its local wing, body, antenna and leg animations remain unchanged. `usePointerTracking.ts` passively records mouse movement and clicks that land within `.hero-art`, while ignoring the page copy, nav and links. Touch input uses the native click event, so the browser can cancel it when the user is scrolling.

The controller renders 18 small copies of the existing model at separate fixed home positions. Their starting angles vary slightly around level flight so they remain upright; repulsion only changes position, not facing direction. It maps the cursor through the active camera and applies smoothly distance-scaled repulsion to the nearest mosquito. Velocity damping and a spring force return that insect to its home as the cursor moves away. Camera-derived circular bounds keep all specimens within the orbit artwork. A compact screen-space ellipse detects a click/tap on one insect, scales only that instance down over `0.18 s`, holds it hidden for three seconds and scales it back over `0.22 s` at its home with its original angle. The countdown pauses when R3F pauses offscreen or for a hidden tab.

The swarm positions and scale, plus interaction constants, live in `mosquitoConfig.ts`: 18 home positions and upright angles; scale `0.15`; repulsion radius `0.4` world units; repulsion strength `2.6`; return strength `1.5`; damping `2.2`; max speed `0.82`; hit padding `28 px`; disappearance `0.18 s`; hidden delay `3 s`; reappearance `0.22 s`. There is no tuning UI, debug overlay, behavior state machine, random movement, message, particles, sound or game UI.

**Verification performed:** `npm run typecheck`, `npm run build` and `git diff --check` passed. The production scene bundle is 925.55 KB minified / 244.48 KB gzip; the existing Vite warning for chunks over 500 KB remains. Browser interaction checks were not available in this pass, so the click animations, swarm appearance and live repulsion remain unverified visually.

## 17. Git branch and working-tree state

The repository is on `main`, tracking `origin/main` at `https://github.com/dhruvilsangani/mosquito-project.git`. The existing remote history was preserved when the repository was initialized and pushed. The simplification source and documentation edits are currently uncommitted; `dist/` output is ignored.

---

This handoff intentionally summarizes website implementation and public-facing goals. Consult `mosquito_project_context.md` for the broader content-strategy handoff; it contains internal project context beyond the current site implementation.
