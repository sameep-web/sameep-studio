# PRD — SAMEEP STUDIO

## Original Problem Statement
Design and build a complete, premium, production-quality creative portfolio website for SAMEEP STUDIO — an independent creative studio brand ("AI Creative Producer & Visual Storyteller"). Premium dark editorial + cinematic aesthetic, exact palette (#101114 / #18191D / #202126 / #F0EEE9 / #A5A5A5 / #FF6338), Space Grotesk + Inter typography, asymmetric editorial layouts, cinematic animations, hash-routed case studies, fully static and GitHub Pages hostable. No fabricated clients, testimonials, awards or metrics; all demonstration content clearly labelled and replaceable.

## Update 2 (2026-12-07): Real Portfolio Integration
Integrate the user's real portfolio projects while preserving the existing design, navigation and identity:
- **AI Commercials (4):** FLACKO — Made to Move (existing case study kept, re-categorised), VÉRAN — Time Reimagined, GILD & GLAZE — Glow Refined, EMBERA COFFEE
- **AI UGC Commercials (3):** SONIQ earbuds, AUREL perfume unboxing, GLOW THEORY vitamin C serum — each carries an "AI-generated UGC" badge, a case-study disclaimer banner (AI-generated personas/voices, not real customers), and meta status "AI-generated demonstration"
- **Client Projects (2):** PK Tax Classes coaching institute advertisement; Physiotherapy Clinic promotional video (Polish-language campaign for a client in Poland) — labelled "Client project", no invented metrics
- **Personal Branding (1):** Sameep personal introduction video
- **Company Project (1):** Company brand film (storytelling & video production, labelled "In-house company project" — no internship mention, no paid-client claim)
- The 4 old generic placeholder slots (perfume/watch/skincare/UGC pipelines) were superseded by these real projects; FLACKO's existing content and media were preserved.
- New `workTypes` taxonomy powers a filter bar on Selected Work (All / AI Commercials / AI UGC / Client / Personal / Company) with counts and layout-animated transitions.
- New `VideoPlayer` component: poster + click-to-play (HTML5 `<video>` for files in `public/videos/`, lazy iframe for embeds); `VideoPlaceholder` branded dashed tile for any project without uploaded media (no media was invented — no videos uploaded yet, so all new projects currently show placeholders; FLACKO keeps its existing AI still).
- Case-study page: type chip, UGC disclaimer, video-as-hero when present, empty-gallery honest notes, related-card placeholder support.
- README documents types, video wiring (file/embed/poster) and project-adding steps.

## Architecture
- Static React 19 (CRA + craco) frontend, Tailwind CSS, Framer Motion 11, Lenis smooth scroll
- Central data: `frontend/src/data/site.js` and `frontend/src/data/projects.js` (11 projects, workTypes, labItems, labFilters, aboutImage)
- Routes: `/` (Hero → Marquee → Selected Work with type filters → Services → Creative Lab → Strategy & Automation → About → Contact → Footer) and `/work/:slug` (case-study template)
- Components: Navbar, Hero (masked reveal, parallax), Marquee, SelectedWork (filters + placeholder tiles), Services, CreativeLab, StrategyAutomation, About, Contact, Footer, Loader, SmoothScroll, Reveal, LogoMark, VideoPlayer/VideoPlaceholder
- SEO meta + SVG favicon; lazy images; prefers-reduced-motion respected; production build passing

## Personas
- Creative agencies & brands evaluating a studio partner
- Recruiters hiring AI video creators / creative interns
- Freelance clients seeking AI product & social content

## Backlog
- P1: Upload all 11 project videos to `public/videos/` and wire each project's `video` field (currently placeholders)
- P1: Real contact links + resume PDF in src/data/site.js (still placeholders)
- P2: Poster thumbnails for each uploaded video
- P2: Custom domain + CNAME on GitHub Pages
- P2: Per-page OG images; keyboard navigation on case studies
