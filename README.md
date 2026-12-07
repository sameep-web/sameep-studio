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

## Projects, Categories & Case Studies

All projects and case-study content live in:

```
frontend/src/data/projects.js
```

Each project has a **type** that powers the "Selected Work" filter bar:

```js
export const workTypes = [
    { id: "ai-commercial", label: "AI Commercials" },
    { id: "ai-ugc", label: "AI UGC Commercials" },
    { id: "client", label: "Client Projects" },
    { id: "personal", label: "Personal Branding" },
    { id: "company", label: "Company Project" },
];
```

To **add a project**, copy any block in `projects`, change the `slug` (becomes `#/work/your-slug`), set `type`, `title`, `category`, `year`, `badge`, the copy fields and the media fields — the grid, filters and case-study page update automatically. Titles, descriptions and categories are all plain text in this one file.

### Video media (the important part)

Every project's `video` field accepts three states:

```js
video: null                                        // shows a clear "VIDEO PLACEHOLDER" tile
video: { kind: "file", src: "videos/veran.mp4",    // your uploaded film
         poster: "videos/veran-poster.jpg" }       // preview thumbnail (recommended)
video: { kind: "embed", src: "https://www.youtube.com/embed/VIDEO_ID",
         poster: "https://.../thumbnail.jpg" }     // YouTube/Vimeo embed, click-to-play
```

- **Upload a film:** drop the file into `frontend/public/videos/` and reference it as `"videos/your-film.mp4"` (works locally and on GitHub Pages), **or** host it externally and paste the full URL. Add a matching `poster` image if you have one — videos without a poster show their first frame as the preview automatically.
- **Embed:** use the platform's `/embed/` URL (YouTube: `https://www.youtube.com/embed/ID`). The iframe only loads after the viewer clicks play, so pages stay fast.
- Click-to-play is built in: viewers see the poster with a play button; clicking starts playback.

**AI UGC projects** (`type: "ai-ugc"`) automatically display a disclaimer on their case study: all persons, voices and testimonials are AI-generated demonstrations, not real customers. Keep this label on any UGC-style work.

### Images

- `thumb` — card thumbnail in the Selected Work grid (or `null` → branded "awaiting media upload" tile)
- `hero` — case-study hero image (used when the project has no video)
- `gallery[]` + `moodNotes[]` — moodboard and visual gallery (or `[]` → an honest "coming soon" note)
- Recommended sizes: thumbnails/hero ≥ 1600px wide, gallery stills ≥ 1200px wide, JPG/WebP under ~400 KB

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
- Video files in `public/videos/` ship with the build automatically; keep them reasonably compressed (H.264/AAC MP4, ~1080p) for fast loading.
- Logo: `frontend/public/favicon.svg` (also used inline in the nav and footer).
