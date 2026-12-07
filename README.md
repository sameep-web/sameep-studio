# SAMEEP STUDIO — Creative Portfolio

A premium, dark-editorial portfolio website for **SAMEEP STUDIO** — an independent creative practice for AI-powered production, visual storytelling and brand identity.

Built with React (Create React App + craco), Tailwind CSS, Framer Motion and Lenis smooth scrolling. Fully static — no backend, database, auth or paid APIs — and ready for **free GitHub Pages hosting**.

---

## Run Locally

```bash
cd frontend
yarn install
yarn start          # dev server on http://localhost:3000
```

Production build (static files in `frontend/build/`):

```bash
yarn build
npx serve -s build  # optional local preview of the build
```

## Editing Content

All copy, links, services, tools and contact channels live in **one file**:

```
frontend/src/data/site.js
```

- Nav labels, availability text, hero metadata, marquee items
- Services (5 disciplines + bullets)
- Strategy & Automation lists, AutoVideoEditor copy
- About bio, practice areas and the tools list
- Contact channels — **replace every placeholder (`your.email@example.com`, `yourhandle`) with your real profiles before sharing the site**

## Projects & Case Studies

All projects and case-study content live in:

```
frontend/src/data/projects.js
```

Each project object supports: `slug, title, category, year, badge, thumb, hero, gallery[], meta, overview, concept, challenge, direction, moodNotes[], workflow[], tools[], contribution, takeaways[], video`.

**To add a project:** copy any existing block, change the `slug` (this becomes `#/work/your-slug`), fill the fields and save — the Selected Work grid and case-study page update automatically.

**Video embeds:** set the project's `video` field to an embed URL (e.g. a YouTube `https://www.youtube.com/embed/VIDEO_ID`) and the case study renders a full player section automatically. Leave it `null` to show images only.

## Replacing Images & Videos

- Every image URL in `site.js` and `projects.js` is a plain URL — swap in your own hosted images, or drop files into `frontend/public/` and reference them (e.g. `my-shot.jpg` → works on GitHub Pages subpaths too when using `%PUBLIC_URL%`-style relative references or the repo root).
- Recommended sizes: project thumbnails/hero ≥ 1600px wide, gallery stills ≥ 1200px wide, JPG (or WebP) under ~400 KB.
- The current images are **AI-generated or stock placeholders** clearly labelled on the site — replace them with your real work.

## Deploy to GitHub Pages (free)

1. Create a GitHub repository (e.g. `sameep-studio`) and push this project.
2. In `frontend/package.json`, add your repo path:

   ```json
   "homepage": "https://<your-username>.github.io/sameep-studio"
   ```

3. Install the deploy helper and add a script:

   ```bash
   cd frontend
   yarn add --dev gh-pages
   ```

   ```json
   "scripts": { "deploy": "yarn build && gh-pages -d build" }
   ```

4. Run:

   ```bash
   yarn deploy
   ```

5. On GitHub: **Settings → Pages → Source: `gh-pages` branch**. Your site goes live at the URL above.

The site uses **HashRouter** (`#/work/...` routes), so deep links and refreshes work on GitHub Pages with zero server configuration. A custom domain can be added later via a `CNAME` file in `frontend/public/`.

## Notes

- Animations respect `prefers-reduced-motion` (loader, smooth scroll, marquee and parallax are disabled automatically).
- All projects are labelled as self-initiated / speculative demonstration concepts — no clients, testimonials, awards or metrics are claimed anywhere.
- Logo: `frontend/public/favicon.svg` (also used inline in the nav and footer).
