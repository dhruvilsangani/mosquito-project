# The Mosquito Project

An anonymous, India-first awareness initiative exploring the mosquito problem through science, curiosity and experimentation. The public site intentionally does not disclose the product or its founders.

## Stack

- React and TypeScript with strict type checking
- Vite for local development and static production builds
- Tailwind CSS v4 through its official Vite plugin
- Three.js, React Three Fiber and Drei for the animated procedural hero specimen
- Existing editorial visual system retained in `src/styles.css`

The current homepage centers “The Mosquito Project”, “Something is buzzing.” and the “I’m interested” CTA inside a full-screen field of small mosquitoes. The seeded canvas swarm uses the supplied `MosquitoHero.tsx` animation: 52 mosquitoes on desktop and 26 on mobile, with gentle drift, cursor repulsion and smooth return. “Project” keeps the existing lime accent. The hero layers static specimen and wing illustrations, a handwritten note, dotted path, olive glow, darker corners and subtle grain from `field-notes/`; decorations ignore pointer input. The existing lower-page sections remain in place while the planned image section is pending direction. No game UI or tuning panel is included. GSAP, physics, a dedicated mosquito game and the science visualization have not been added.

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

The active hero canvas animation lives in `src/experiences/mosquito-hero/MosquitoHero.tsx`. The previous R3F controller and model remain in the repository as unused legacy source. Keep future experiences in their own `src/experiences/<experience-name>/` folders.

The page renders immediately. `MosquitoHero.tsx` draws the swarm to a transparent 2D canvas and scales it for the current viewport. It observes reduced motion, document visibility, and hero visibility before running its animation frame. Mosquito illustrations used as background decoration live in `field-notes/`; the page uses no mosquito image fallback or external model.

## Notes

### Connect the interest form to Google Sheets

1. Open the private spreadsheet that should receive signups and copy its ID from the URL between `/d/` and `/edit`.
2. In the spreadsheet, open **Extensions → Apps Script** and paste [Code.gs](integrations/google-sheets/Code.gs) into the editor. In **Project Settings → Script Properties**, set `INTEREST_SPREADSHEET_ID` to the spreadsheet ID and `INTEREST_SHARED_SECRET` to a private random value.
3. [Deploy the script as a web app](https://developers.google.com/apps-script/guides/web#deploy_a_script_as_a_web_app). Set **Execute as** to **Me** and **Who has access** to **Anyone** so the server can reach the script without a Google session. The script requires the shared secret for writes. Keep the spreadsheet itself private.
4. Set `INTEREST_WEB_APP_URL` to the deployment URL ending in `/exec`, and set `INTEREST_SHARED_SECRET` to the same secret in the Vercel project's server environment variables. Redeploy the branch with the environment variables applied. Use Vercel Preview or `vercel dev` to exercise the API route. Vite alone serves the frontend.
5. Submit a test address and check for the email and timestamp in the **Interest signups** tab. The script creates the tab on the first successful write and treats repeated email addresses as a single signup.

- The WhatsApp action opens a prefilled share prompt; it does not collect submissions.
- Google Fonts are used when online; the CSS font stack provides a local fallback.
- No tests or prior application configuration were present during the initial migration.
- The production build reports a large deferred scene chunk; see `PROJECT_CONTEXT.md` for current bundle measurements and browser verification notes.
