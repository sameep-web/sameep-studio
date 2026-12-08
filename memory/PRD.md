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

## Update 5 (2026-12-07): Stable video hosting — all 11 films self-hosted
- **All 11 videos now bundled in `public/videos/`** (H.264 + AAC, MP4, original aspect ratios preserved): 192 MB total. No more dependence on expiring upload URLs.
- **Backups**: All 11 originals stored in `public/videos-backup/` (194 MB) before any processing.
- **Re-encoded from HEVC to H.264**: PK Tax Classes (1440×2560 vertical) and FLACKO (1080×1920 vertical) — both now play picture + audio everywhere.
- **Already H.264**: VÉRAN, GILD & GLAZE, EMBERA, SONIQ, AUREL, GLOW THEORY, Physiotherapy, Personal Intro, Company Brand Film — copied as-is to preserve quality.
- **Thumbnails bundled**: 3 custom PNG posters (FLACKO campaign, PK Tax classroom, Personal banner) moved to `public/videos/` and referenced locally. Total storage: 386 MB.
- **PK Tax Classes playback fixed** as part of this batch.
- Production build passes; all 11 videos verified playing (horizontal + vertical orientations, audio + picture). No changes to titles, descriptions, thumbnails or design.
- GitHub Pages deployment deferred per user request — final testing and backup first.

## Update 4 (2026-12-07): Real contact details + service list
- **Contact section**: replaced placeholder channels with real ones — Email (sameep212@gmail.com, mailto), LinkedIn (/in/sameep-67848b2b6), GitHub (sameep-web), Instagram (@_sameep____). Added recognizable lucide icons, click-to-open behavior (mailto for email, new tab for socials), removed the "placeholder" note and resume slot.
- **Services list**: updated to reflect actual offerings — AI Video Production, Branding & Creative Direction, AI Product Photography, AI UGC Commercials, Brand Films & Video Production. Preserved layout and numbering.
- **Video fixes**: PK Tax Classes and FLACKO re-encoded from HEVC (H.265, browser-unsupported) to H.264 + AAC, bundled in `public/videos/`. Both now play picture + audio reliably. 9 other films still on upload URLs.
- Production build passes; all 4 contact links verified (mailto + 3 socials), services list renders with new offerings, videos still play.

## Update 3 (2026-12-07): All 11 videos integrated
The user uploaded all 11 project films (across two batches). Each was identified by content inspection and wired into the correct project's `video` field with a public artifact URL (set via `xtools__set_asset_visibility`), so no placeholder tiles remain:
- FLACKO (vertical), VÉRAN, GILD & GLAZE, EMBERA COFFEE
- SONIQ earbuds, AUREL perfume unboxing, GLOW THEORY serum (all AI UGC, disclaimer preserved)
- PK Tax Classes (vertical, Hindi-language), Physiotherapy Clinic (Polish-language)
- Sameep personal introduction video, Company brand film (Bedrock)
VideoPlayer shows first-frame previews (poster fallback) with click-to-play; SelectedWork cards use hover-to-play video previews with a "Play film" chip. PK Tax Classes copy corrected to Hindi-language. Production build passing; all 11 public video URLs return 200.

## Personas
- Creative agencies & brands evaluating a studio partner
- Recruiters hiring AI video creators / creative interns
- Freelance clients seeking AI product & social content

## Backlog
- P2: Custom poster thumbnails for the remaining 8 videos (3 custom ones done: FLACKO, PK Tax, Personal Intro)
- P2: Custom domain + CNAME on GitHub Pages
- P2: Per-page OG images; keyboard navigation on case studies
- P3: Resume link (deferred to later update)

## Update 6 (2026-12-08): About section — personal introduction with photo
- **Personal photograph**: Sameep's original photo (IMG_3483) displayed on the right side of About, ~40% width, elegant portrait crop with face and upper body clearly visible. No AI modifications.
- **Content**: New eyebrow "ABOUT THE CREATOR", heading "Behind the Studio", concise introduction about AI Creative Producer & Visual Storyteller work, Education & Background (B.Tech CSE only), and Creative Toolkit organized by category (AI Video Production: Google Flow/Veo/Kling/Runway; Video Editing: CapCut/DaVinci/Clipchamp; Design: Canva; Audio: ElevenLabs; Development: Python/Claude Code/FFmpeg/Ollama).
- **Layout**: Two-column on desktop (left: intro/education/toolkit, right: photo), stacked on mobile. Dark cinematic background, orange accents, premium typography preserved. No social links added to About (kept in Contact).
- Production build passes; photo loads correctly on desktop and mobile; Contact section unchanged; all other sections untouched.
