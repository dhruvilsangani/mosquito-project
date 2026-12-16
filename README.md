# The Mosquito Project

An anonymous, India-first awareness initiative exploring the mosquito problem through science, curiosity and experimentation. The public site intentionally does not disclose the product or its founders.

## Stack

- React and TypeScript with strict type checking
- Vite for local development and static production builds
- Tailwind CSS v4 through its official Vite plugin
- Three.js, React Three Fiber and Drei for the animated procedural hero specimen
- Existing editorial visual system retained in `src/styles.css`

The hero scene is dynamically imported. It shows 18 small mosquitoes in varied, upright orientations, spread through the orbit; the nearest one gently repels from a nearby cursor without turning, then returns to its home position. Clicking or tapping one scales it away, keeps it hidden for three seconds, then scales it back in. No game UI or tuning panel is included. GSAP, physics, a dedicated mosquito game and the science visualization have not been added.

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

The hero experience lives in `src/experiences/mosquito-hero/`; the interaction controller is `MosquitoController.tsx`, and the reusable mosquito rig is under `src/three/models/mosquito/`. Keep future experiences in their own `src/experiences/<experience-name>/` folders, with logic independent from rendering where practical. Follow the hero’s dynamic import, capped pixel ratio and viewport/tab pausing.

The page renders immediately. The hero shows its existing orbit artwork while the 3D scene loads; once ready, the 18 mosquitoes appear with a brief staggered scale-in. There is no static mosquito illustration. The procedural model in `src/three/models/mosquito/MosquitoModel.tsx` is the replaceable hero model implementation. A future GLTF/GLB loader can replace it without changing the surrounding page sections. Add model assets under `public/models/` and document their license before use.

## Notes

- The WhatsApp action opens a prefilled share prompt; it does not collect submissions.
- Google Fonts are used when online; the CSS font stack provides a local fallback.
- No tests or prior application configuration were present during the initial migration.
- The production build reports a large deferred scene chunk; see `PROJECT_CONTEXT.md` for current bundle measurements and browser verification notes.
