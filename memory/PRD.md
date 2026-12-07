# PRD — SAMEEP STUDIO

## Original Problem Statement
Design and build a complete, premium, production-quality creative portfolio website for SAMEEP STUDIO — an independent creative studio brand ("AI Creative Producer & Visual Storyteller"). Premium dark editorial + cinematic aesthetic, exact palette (#101114 / #18191D / #202126 / #F0EEE9 / #A5A5A5 / #FF6338), Space Grotesk + Inter typography, asymmetric editorial layouts, cinematic animations, hash-routed case studies, fully static and GitHub Pages hostable. No fabricated clients, testimonials, awards or metrics; all demonstration content clearly labelled and replaceable.

## User Choices (from clarification)
- Mix of AI-generated cinematic + curated stock placeholder imagery
- Dedicated case-study pages via hash routes (#/work/:slug)
- AI-generated dark cinematic hero visual
- Keep existing React (CRA) scaffold in the workspace
- HashRouter, fully functional interactions only, README, production build must pass

## Architecture
- Static React 19 (CRA + craco) frontend, Tailwind CSS, Framer Motion 11, Lenis 1.3 smooth scroll
- Central data: `frontend/src/data/site.js` (nav, services, strategy, about, tools, contact) and `frontend/src/data/projects.js` (5 case studies + 6 lab experiments + filters)
- Routes: `/` (single-page home: Hero → Marquee → Selected Work → Services → Creative Lab → Strategy & Automation → About → Contact → Footer) and `/work/:slug` (case-study template)
- Components: Navbar (sticky, scroll-aware, IntersectionObserver active section, mobile overlay), Hero (masked line-by-line reveal, parallax bg), Marquee, SelectedWork (asymmetric 12-col grid), Services, CreativeLab (animated filters), StrategyAutomation (AutoVideoEditor spotlight), About, Contact (functional mailto + placeholders + toast), Footer, Loader (once-per-session intro), SmoothScroll, Reveal helpers, LogoMark SVG
- SEO: title, description, OG/Twitter meta, SVG favicon, theme-color; lazy-loaded images; prefers-reduced-motion respected throughout
- No backend calls remain; frontend/.env REACT_APP_BACKEND_URL untouched

## Implemented (2026-12-07)
- Full site v1: all sections, 5 labelled speculative case studies, 6 lab experiments with filters, AutoVideoEditor in-development spotlight, placeholder contact channels, README with GitHub Pages deploy guide, production build passing (148 kB gzip JS)

## Personas
- Creative agencies & brands evaluating a studio partner
- Recruiters hiring AI video creators / creative interns
- Freelance clients seeking AI product & social content

## Core Requirements (static)
1. Premium dark editorial design, exact brand palette & fonts — done
2. Cinematic hero with signature on-load reveal — done
3. Functional project cards → hash-routed case studies — done
4. Case-study template from central data — done
5. Services / Lab / Strategy & Automation / About / Contact sections — done
6. GitHub Pages compatibility + README — done
7. Content integrity (no fabricated claims) — done

## Backlog
- P1: Replace all placeholder media with real project assets (owner: user)
- P1: Real contact links + resume PDF in src/data/site.js (owner: user)
- P2: Add YouTube/Vimeo embeds via each project's `video` field
- P2: Custom domain + CNAME on GitHub Pages
- P2: Project detail "next/prev" keyboard navigation, per-page OG images
