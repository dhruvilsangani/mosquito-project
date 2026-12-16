# The Mosquito Project

An anonymous, India-first awareness initiative exploring the mosquito problem through science, curiosity and experimentation. The public site intentionally does not disclose the product or its founders.

## Stack

- React and TypeScript with strict type checking
- Vite for local development and static production builds
- Tailwind CSS v4 through its official Vite plugin
- Three.js, React Three Fiber and Drei for the animated procedural hero specimen
- Existing editorial visual system retained in `src/styles.css`

The hero scene is dynamically imported. GSAP, physics, the mosquito game and the science visualization have not been added.

## Run locally

```sh
npm install
npm run dev
```

## Build and type check

```sh
npm run typecheck
npm run build
npm run preview
```

## Structure

```text
public/                 Static public assets, including the favicon
src/App.tsx              Landing page and small section components
src/main.tsx             React entry point
src/styles.css           Tailwind import and retained brand styles
index.html               Minimal Vite shell and SEO/social metadata
```

## Extending the site

The hero experience lives in `src/experiences/mosquito-hero/`; the reusable mosquito rig is under `src/three/models/mosquito/`. Keep future games and simulations in their own `src/experiences/<experience-name>/` folders, with logic independent from rendering where practical. Follow the hero’s dynamic import, capped pixel ratio, viewport/tab pausing, reduced-motion handling and SVG fallback pattern.

The hand-drawn SVG in `src/experiences/mosquito-hero/MosquitoFallback.tsx` remains the loading, reduced-motion and failure fallback. The procedural model in `src/three/models/mosquito/MosquitoModel.tsx` is the replaceable hero model implementation. A future GLTF/GLB loader can replace it without changing the surrounding page sections. Add model assets under `public/models/` and document their license before use.

## Notes

- The WhatsApp action opens a prefilled share prompt; it does not collect submissions.
- Google Fonts are used when online; the CSS font stack provides a local fallback.
- No tests or prior application configuration were present during the initial migration.
- The production build reports a large deferred scene chunk; see `PROJECT_CONTEXT.md` for current bundle measurements and browser verification notes.
