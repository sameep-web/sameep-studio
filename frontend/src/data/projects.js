// ─────────────────────────────────────────────────────────────
// CENTRAL PROJECT DATA — every project and case study lives here.
//
// HOW TO EDIT
// - type: one of "ai-commercial" | "ai-ugc" | "client" | "personal" | "company"
//   (labels shown on the site come from workTypes below)
// - video: { kind: "file", src: "videos/my-film.mp4", poster: "url or path" }
//          { kind: "embed", src: "https://www.youtube.com/embed/ID", poster: "..." }
//          null → shows a clear "video placeholder" tile until you upload media
//          Files go in frontend/public/videos/ and are referenced as "videos/my-film.mp4"
// - thumb / hero / gallery: image URLs or local public/ paths (set to null/[] if none yet)
// - Every text field is plain copy — edit freely.
//
// AI UGC projects are clearly labelled on the site: AI-generated personas
// and voices, NOT genuine customer testimonials.
// ─────────────────────────────────────────────────────────────

export const workTypes = [
    { id: "ai-commercial", label: "AI Commercials" },
    { id: "ai-ugc", label: "AI UGC Commercials" },
    { id: "client", label: "Client Projects" },
    { id: "personal", label: "Personal Branding" },
    { id: "company", label: "Company Project" },
];

export const projects = [
    // ── AI COMMERCIALS ─────────────────────────────────────────
    {
        type: "ai-commercial",
        slug: "flacko-made-to-move",
        title: "FLACKO: MADE TO MOVE",
        category: "AI Commercial / Footwear Advertising",
        year: "2025",
        badge: "Self-initiated concept",
        thumb: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/2ecea14a905394e7_Create%20It_%20Urban%20Athlete%20in%20the%20Rain.png",
        hero: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/2ecea14a905394e7_Create%20It_%20Urban%20Athlete%20in%20the%20Rain.png",
        gallery: [
            "https://images.unsplash.com/photo-1789520482092-bf7a66ef8281?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
            "https://images.unsplash.com/photo-1789521123698-0fc6ee46ebc8?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
            "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/b8d23b56c24fbb5aca653eab3f4979029c37956d5b24b013b76a71d736a558d7.jpeg",
        ],
        cardDescription: "High-velocity kinetic AI commercial exploring a night-runner's momentum, neon reflections and footwear texture.",
        meta: {
            role: "Creative Direction, AI Production, Edit",
            timeline: "3-week self-initiated sprint",
            status: "Speculative — not client work",
            deliverables: "60s hero film concept, 9:16 cutdowns, key stills",
        },
        overview:
            "A self-initiated exploration into AI-generated sports advertising: how far can generative video go in capturing the kinetic energy of a night run without a camera crew, a location or a physical product sample?",
        concept:
            "Made to Move is built around a single idea — momentum as light. Every frame keeps the eye travelling: neon reflections on wet asphalt, motion-blurred strides and a rhythm that never settles. The fictional FLACKO brand exists purely as a canvas for the craft.",
        challenge:
            "Holding a consistent, believable athlete silhouette and footwear form across multiple generated shots — historically the hardest part of AI production — while keeping the pacing discipline of a real 60-second commercial spot.",
        direction:
            "A dark, high-contrast night palette with one warm accent carried through every scene. Tight rhythmic editing in the vein of performance-sport advertising, with typography treated as motion rather than decoration.",
        moodNotes: ["Neon on wet asphalt", "Long-exposure sports photography", "Kinetic type in title cards"],
        workflow: [
            { step: "01", title: "Research & References", detail: "Moodboards from night-run photography, sport commercials and street-light cinematography." },
            { step: "02", title: "Look Development", detail: "Locked a dark base with a single ember accent; generated still passes for lighting language." },
            { step: "03", title: "Motion Generation", detail: "Multi-pass image-to-video generation with fixed seeds to protect subject consistency." },
            { step: "04", title: "Edit & Sound Rhythm", detail: "Cut assembled to a beat map before final shot selection, so pacing leads the picture." },
            { step: "05", title: "Grade & Finishing", detail: "Unified grade across diffusion outputs; grain and halation added for filmic cohesion." },
        ],
        tools: ["Kling AI", "Veo", "Midjourney v6.1", "CapCut", "DaVinci Resolve"],
        contribution:
            "Every stage of this concept was produced end-to-end as a personal study — reference building, prompt architecture, edit, sound and grade — to pressure-test a repeatable AI commercial pipeline.",
        takeaways: [
            "Multi-pass generation with locked seeds is the key to subject consistency",
            "Lock the sound rhythm before final shot selection",
            "One accent colour, used sparingly, sharpens the whole film",
        ],
        video: {
            kind: "file",
            src: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/e7cdb4134542ade8_VID_20260824_042015_585_bsl.mp4",
            poster: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/2ecea14a905394e7_Create%20It_%20Urban%20Athlete%20in%20the%20Rain.png",
        },
    },
    {
        type: "ai-commercial",
        slug: "veran-time-reimagined",
        title: "VÉRAN — TIME, REIMAGINED",
        category: "AI Commercial / Luxury Watch",
        year: "2025",
        badge: "Self-initiated concept",
        thumb: null,
        hero: null,
        gallery: [],
        cardDescription: "A luxury watch commercial reimagining time as light and geometry — macro mechanics, atmosphere and precision rhythm, generated end-to-end with AI.",
        meta: {
            role: "Concept, AI Production, Edit",
            timeline: "Self-initiated production",
            status: "Speculative concept — fictional brand",
            deliverables: "Hero commercial, cutdowns, key stills",
        },
        overview:
            "VÉRAN is a fictional luxury watch brand and a study in translating horological craft into generative imagery: macro mechanics, controlled light and a pace that feels engineered rather than edited.",
        concept:
            "Time, Reimagined treats the movement as architecture — slow reveals, drifting atmosphere and precision cuts timed to a mechanical sound design.",
        challenge:
            "Keeping gear geometry, jewel placement and case proportions believable across a full edit — the exact places generative models most often break.",
        direction:
            "Cold steel against warm ember accents, symmetrical framing and museum-style lighting: restraint as the luxury signal.",
        moodNotes: [],
        workflow: [
            { step: "01", title: "Anatomy Study", detail: "Macro horology references locked before generation to guide mechanical detail." },
            { step: "02", title: "Look Development", detail: "Steel tones, ember accents and atmospheric plates defined as the film's palette." },
            { step: "03", title: "Motion Generation", detail: "Multi-pass macro generation with reference-locked seeds for mechanical consistency." },
            { step: "04", title: "Edit & Grade", detail: "Percussive cut synced to tick accents; contrast-first finishing grade." },
        ],
        tools: ["Veo", "Kling AI", "CapCut", "DaVinci Resolve"],
        contribution:
            "Conceived, generated and finished end-to-end as a personal demonstration of AI watch advertising — from anatomy research to final grade.",
        takeaways: [
            "Mechanical anatomy must be reference-locked before generation",
            "Sound design carries perceived production value",
            "Symmetry is the fastest route to 'expensive'",
        ],
        video: {
            kind: "file",
            src: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/6ac9a6fd94151eea_lv_0_20260831214544.mp4",
            poster: null,
        },
    },
    {
        type: "ai-commercial",
        slug: "gild-and-glaze-glow-refined",
        title: "GILD & GLAZE — GLOW, REFINED",
        category: "AI Commercial / Skincare & Beauty",
        year: "2025",
        badge: "Self-initiated concept",
        thumb: null,
        hero: null,
        gallery: [],
        cardDescription: "A skincare commercial built on moisture physics — droplets, textures and packaging rendered generatively with a refined, warm palette.",
        meta: {
            role: "Creative Direction, AI Production, Edit",
            timeline: "Self-initiated production",
            status: "Speculative concept — fictional brand",
            deliverables: "Hero commercial, vertical cutdowns, stills",
        },
        overview:
            "GILD & GLAZE is a fictional skincare brand and a beauty-category study: can generative production capture the tactile vocabulary of modern skincare — droplet physics, botanicals and packaging that feels touchable?",
        concept:
            "Glow, Refined freezes hydration at its most tactile: every frame a moment of moisture — a droplet mid-fall, a ripple in serum — around packaging that stays consistent across the set.",
        challenge:
            "Believable liquid behaviour and locked packaging geometry across every shot, without slipping into the over-polished look typical of AI beauty imagery.",
        direction:
            "Glass, water and botanicals against deep shadow; soft warm light as the campaign's signature and calm as its energy.",
        moodNotes: [],
        workflow: [
            { step: "01", title: "Texture Library", detail: "Droplet, ripple and condensation plates generated for reuse across the set." },
            { step: "02", title: "Packaging Consistency", detail: "Form, material and label geometry locked across all shots." },
            { step: "03", title: "Hero Compositions", detail: "Single moments of moisture physics staged as the campaign's hero frames." },
            { step: "04", title: "Edit & Delivery", detail: "Calm, slow-build edit; cutdowns adapted for vertical feed placements." },
        ],
        tools: ["Midjourney v6.1", "Runway", "CapCut", "Topaz Video AI"],
        contribution:
            "Produced end-to-end as a personal beauty-category study — full campaign visual language generated, graded and packaged with zero photography.",
        takeaways: [
            "Physics accuracy is a prompt-vocabulary problem",
            "Lock packaging geometry before generating scenes",
            "A texture library compounds across future projects",
        ],
        video: {
            kind: "file",
            src: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/2aded0b1cffe841c_lv_0_20260901174132.mp4",
            poster: null,
        },
    },
    {
        type: "ai-commercial",
        slug: "embera-coffee",
        title: "EMBERA COFFEE",
        category: "AI Commercial / Food & Beverage",
        year: "2025",
        badge: "Self-initiated concept",
        thumb: null,
        hero: null,
        gallery: [],
        cardDescription: "A coffee brand commercial celebrating craft and warmth — steam, texture and slow pours generated as cinematic product storytelling.",
        meta: {
            role: "Concept, AI Production, Edit",
            timeline: "Self-initiated production",
            status: "Speculative concept — fictional brand",
            deliverables: "Hero commercial, social cutdowns, stills",
        },
        overview:
            "EMBERA is a fictional coffee brand and a food-and-beverage study in warmth: macro pours, rising steam and tactile roast textures, all generated — no studio, no props, no camera.",
        concept:
            "Embera frames coffee as ritual: slow pours, drifting steam and warm practical light, cut to a rhythm that builds like a morning.",
        challenge:
            "Liquid dynamics and steam behaviour — keeping pours physically honest while holding the brand's warm, roasted palette across every shot.",
        direction:
            "Warm amber key light, deep roasted browns and close tactile macro work: comfort rendered cinematically.",
        moodNotes: [],
        workflow: [
            { step: "01", title: "Ritual Research", detail: "Reference plates of specialty-coffee pours, steam and texture." },
            { step: "02", title: "Look Development", detail: "Amber-brown palette and practical-light language locked early." },
            { step: "03", title: "Motion Generation", detail: "Macro pour passes with physics-anchored prompting." },
            { step: "04", title: "Edit & Grade", detail: "Slow-building cut; warm grade unified across diffusion outputs." },
        ],
        tools: ["Kling AI", "Veo", "Midjourney v6.1", "CapCut"],
        contribution:
            "Concept, generation and edit produced end-to-end as a personal demonstration of AI food-and-beverage advertising.",
        takeaways: [
            "Steam and liquid demand physics-first prompting",
            "Warmth is a lighting decision before it is a grade",
            "Macro intimacy sells craft categories",
        ],
        video: {
            kind: "file",
            src: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/589c17c97ff697cb_lv_0_20260830163759.mp4",
            poster: null,
        },
    },

    // ── AI UGC COMMERCIALS (AI-generated personas — not real testimonials) ──
    {
        type: "ai-ugc",
        slug: "soniq-earbuds-ugc",
        title: "SONIQ — EARBUDS UGC",
        category: "AI UGC Commercial / Audio",
        year: "2025",
        badge: "AI-generated UGC",
        thumb: null,
        hero: null,
        gallery: [],
        cardDescription: "A short-form earbuds ad in UGC style — native vertical framing, creator energy and hook-first pacing, produced entirely with AI.",
        meta: {
            role: "Script, AI Production, Edit",
            timeline: "Self-initiated production",
            status: "AI-generated demonstration — fictional brand",
            deliverables: "Vertical UGC commercial, hook variants",
        },
        overview:
            "SONIQ is a vertical UGC-style commercial for a fictional earbuds brand, built to test how convincing an AI-generated creator ad can look in a real feed.",
        concept:
            "A creator unboxes, tests and reacts — but every face, voice and reaction is AI-generated, sequenced around a three-beat hook structure: hook, demonstration, payoff.",
        challenge:
            "Maintaining a consistent, natural on-camera persona and believable product handling across vertical AI shots.",
        direction:
            "Native phone-camera energy: handheld framing, kinetic captions and fast hook-to-payoff pacing that feels at home in the feed.",
        moodNotes: [],
        workflow: [
            { step: "01", title: "Hook Script", detail: "Three-beat structure scripted before any generation." },
            { step: "02", title: "Persona Consistency", detail: "Creator identity reference-locked across all shots." },
            { step: "03", title: "Vertical Generation", detail: "9:16-first AI generation with platform-native framing." },
            { step: "04", title: "Kinetic Assembly", detail: "Captions, voice and cuts assembled in a reusable vertical template." },
        ],
        tools: ["HeyGen", "Kling AI", "ElevenLabs", "CapCut"],
        contribution:
            "Scripted, generated and edited end-to-end as a personal exploration of AI-produced UGC advertising.",
        takeaways: [
            "AI UGC lives or dies on persona consistency",
            "Hooks are strategy, not decoration",
            "Vertical-first framing beats cropped 16:9 every time",
        ],
        video: {
            kind: "file",
            src: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/812cace51ef6ede1_lv_0_20261125113518.mp4",
            poster: null,
        },
    },
    {
        type: "ai-ugc",
        slug: "aurel-perfume-ugc",
        title: "AUREL — PERFUME UNBOXING UGC",
        category: "AI UGC Commercial / Fragrance",
        year: "2025",
        badge: "AI-generated UGC",
        thumb: null,
        hero: null,
        gallery: [],
        cardDescription: "A luxury perfume unboxing in UGC style — unboxing ritual, tactile close-ups and reaction beats, all AI-generated.",
        meta: {
            role: "Script, AI Production, Edit",
            timeline: "Self-initiated production",
            status: "AI-generated demonstration — fictional brand",
            deliverables: "Vertical unboxing commercial, stills",
        },
        overview:
            "AUREL is a fictional fragrance house and a UGC-format study: the unboxing ritual as short-form theatre, produced entirely with generative tools.",
        concept:
            "The unboxing as ceremony: tissue, glass and light in tight macro, paced like a creator reel with a luxury accent and a clear reaction beat.",
        challenge:
            "Material realism — glass refraction, paper texture and seal details — while keeping the on-camera persona consistent shot to shot.",
        direction:
            "Warm, tactile and unhurried: macro-first framing and a pace that lets the ritual carry the luxury.",
        moodNotes: [],
        workflow: [
            { step: "01", title: "Ritual Board", detail: "Unboxing beat map: seal, reveal, first scent, reaction." },
            { step: "02", title: "Material Passes", detail: "Glass and paper textures reference-locked for realism." },
            { step: "03", title: "Persona Generation", detail: "Consistent creator identity across every vertical shot." },
            { step: "04", title: "Assembly", detail: "Reaction-beat edit with kinetic captions and sound design." },
        ],
        tools: ["HeyGen", "Midjourney v6.1", "Kling AI", "CapCut"],
        contribution:
            "Scripted, generated and edited end-to-end as a personal exploration of luxury unboxing in an AI UGC format.",
        takeaways: [
            "Tactile macro detail sells luxury in vertical video",
            "Ritual structure gives unboxings a narrative spine",
            "Consistency locks matter most in persona-led formats",
        ],
        video: {
            kind: "file",
            src: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/b779b63f8209c844_lv_0_20261125115914.mp4",
            poster: null,
        },
    },
    {
        type: "ai-ugc",
        slug: "glow-theory-vitamin-c-ugc",
        title: "GLOW THEORY — VITAMIN C SERUM UGC",
        category: "AI UGC Commercial / Skincare",
        year: "2025",
        badge: "AI-generated UGC",
        thumb: null,
        hero: null,
        gallery: [],
        cardDescription: "A vitamin C serum UGC ad — skin textures, droplet macros and a results-style narrative structure, generated with AI.",
        meta: {
            role: "Script, AI Production, Edit",
            timeline: "Self-initiated production",
            status: "AI-generated demonstration — fictional brand",
            deliverables: "Vertical UGC commercial, hook variants",
        },
        overview:
            "GLOW THEORY is a fictional skincare brand and a UGC-format study: a results-style serum ad built like a creator review, with every element generated.",
        concept:
            "Structured like a creator review: hook, application macro, texture payoff and a closing invitation — nothing filmed, everything generated.",
        challenge:
            "Skin realism and serum physics without crossing into uncanny territory, across a full results-style structure.",
        direction:
            "Clean, bright and close: honest textures and confident captions rather than heavy grading.",
        moodNotes: [],
        workflow: [
            { step: "01", title: "Review Structure", detail: "Hook-application-payoff beat map scripted first." },
            { step: "02", title: "Texture Passes", detail: "Skin and serum macro plates generated and curated." },
            { step: "03", title: "Persona Generation", detail: "Consistent presenter identity locked across shots." },
            { step: "04", title: "Assembly", detail: "Fast vertical edit with kinetic captions and clean sound." },
        ],
        tools: ["Kling AI", "HeyGen", "Midjourney v6.1", "CapCut"],
        contribution:
            "Scripted, generated and edited end-to-end as a personal exploration of AI-produced skincare UGC.",
        takeaways: [
            "Review-style structure transfers naturally to AI UGC",
            "Texture curation is half the edit",
            "Restraint keeps skin realism out of the uncanny valley",
        ],
        video: {
            kind: "file",
            src: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/13a6b9fb98f818d2_1000095876.mp4",
            poster: null,
        },
    },

    // ── CLIENT PROJECTS ────────────────────────────────────────
    {
        type: "client",
        slug: "pk-tax-classes",
        title: "PK TAX CLASSES",
        category: "Client Project / Coaching Institute Advertisement",
        year: "2025",
        badge: "Client project",
        thumb: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/a425b4e970b758da_PK%20Tax%20Classes_%20Exam%20Readiness%20Classroom.png",
        hero: null,
        gallery: [],
        cardDescription: "A promotional advertisement created for PK Tax Classes, a coaching institute, introducing its programmes to prospective students (Hindi-language).",
        meta: {
            role: "Video Production, Edit",
            timeline: "Client commission",
            status: "Client project",
            deliverables: "Promotional advertisement",
        },
        overview:
            "A promotional advertisement produced for PK Tax Classes, a coaching institute — a Hindi-language film presenting the institute's offering clearly and confidently to prospective students.",
        concept:
            "A trust-first structure: introduce the institute, show the learning environment and close with a clear invitation to enrol.",
        challenge:
            "Communicating a coaching institute's value quickly and credibly within a short promotional format.",
        direction:
            "Clean, professional and approachable — organised framing and clear messaging over heavy stylisation.",
        moodNotes: [],
        workflow: [
            { step: "01", title: "Brief & Planning", detail: "Aligned with the institute on audience, message and format." },
            { step: "02", title: "Production", detail: "Filmed the institute's spaces, teaching and student context." },
            { step: "03", title: "Edit", detail: "Structured the story: introduction, environment, invitation." },
            { step: "04", title: "Delivery", detail: "Final advertisement delivered in the formats the client needed." },
        ],
        tools: ["Videography", "Editing"],
        contribution:
            "End-to-end production of the advertisement — planning, filming and editing the final promotional video for the institute.",
        takeaways: [
            "Clear messaging beats heavy stylisation in education marketing",
            "Real environments build trust faster than graphics",
            "A single call to action keeps a promo honest and effective",
        ],
        video: {
            kind: "file",
            src: "videos/pk-tax-classes.mp4",
            poster: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/a425b4e970b758da_PK%20Tax%20Classes_%20Exam%20Readiness%20Classroom.png",
        },
    },
    {
        type: "client",
        slug: "physiotherapy-clinic",
        title: "PHYSIOTHERAPY CLINIC",
        category: "Client Project / Promotional Video — Polish-Language Campaign",
        year: "2025",
        badge: "Client project",
        thumb: null,
        hero: null,
        gallery: [],
        cardDescription: "A promotional video for a physiotherapy clinic in Poland — a Polish-language campaign introducing the clinic's care and services.",
        meta: {
            role: "Video Production, Edit",
            timeline: "Client commission — Poland",
            status: "Client project",
            deliverables: "Promotional video (Polish-language campaign)",
        },
        overview:
            "A promotional video produced for a physiotherapy clinic client in Poland, delivered as a Polish-language campaign to introduce the clinic and its approach to care.",
        concept:
            "A calm, human-centred introduction: the clinic space, practitioners at work and a reassuring close that invites viewers to book a visit.",
        challenge:
            "Making healthcare feel personal and trustworthy in a short promotional format, with all messaging delivered naturally in Polish.",
        direction:
            "Warm, clean and reassuring — soft light, unhurried pacing and clear on-screen messaging.",
        moodNotes: [],
        workflow: [
            { step: "01", title: "Brief & Planning", detail: "Shaped the message with the clinic for a Polish-speaking audience." },
            { step: "02", title: "Production", detail: "Filmed the clinic space, treatments and practitioner interactions." },
            { step: "03", title: "Edit", detail: "Calm, reassuring cut with Polish-language messaging throughout." },
            { step: "04", title: "Delivery", detail: "Final campaign video delivered for the clinic's channels." },
        ],
        tools: ["Videography", "Editing"],
        contribution:
            "End-to-end production of the promotional video — planning, filming and editing the final Polish-language campaign piece.",
        takeaways: [
            "Health advertising earns trust through calm, not volume",
            "Practitioners at work are the strongest visuals a clinic has",
            "Native-language messaging is non-negotiable for local campaigns",
        ],
        video: {
            kind: "file",
            src: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/2a3e94bb3e03fe69_lv_0_20260829125758.mp4",
            poster: null,
        },
    },

    // ── PERSONAL BRANDING ──────────────────────────────────────
    {
        type: "personal",
        slug: "sameep-personal-introduction",
        title: "SAMEEP — PERSONAL INTRODUCTION VIDEO",
        category: "Personal Branding / Introduction Film",
        year: "2025",
        badge: "Personal project",
        thumb: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/e31801e80ab72f10_Neon%20AI%20Video%20Studio%20Banner.png",
        hero: null,
        gallery: [],
        cardDescription: "A personal introduction film for my own brand — who I am, how I work and the creative practice behind SAMEEP STUDIO.",
        meta: {
            role: "Script, Production, Edit",
            timeline: "Personal project",
            status: "Self-initiated",
            deliverables: "Personal introduction film",
        },
        overview:
            "A short introduction film for my personal brand: a direct-to-camera piece introducing who I am, the work I do and the studio practice behind SAMEEP STUDIO.",
        concept:
            "Speak directly and keep it honest: a tight script, one location and a structure that moves from background to craft to ambition.",
        challenge:
            "Saying something real in under two minutes — personality without padding.",
        direction:
            "Minimal setup, confident framing and natural delivery; the edit stays out of the way of the message.",
        moodNotes: [],
        workflow: [
            { step: "01", title: "Script", detail: "A tight, spoken-in-my-own-voice structure: who, what, why." },
            { step: "02", title: "Production", detail: "Simple setup, one location, direct-to-camera delivery." },
            { step: "03", title: "Edit", detail: "Clean cut with restrained graphics and clear pacing." },
            { step: "04", title: "Delivery", detail: "Master versions prepared for site, LinkedIn and pitch use." },
        ],
        tools: ["Videography", "Editing"],
        contribution:
            "Everything — script, on-camera delivery, filming and edit — produced myself as the cornerstone of my personal branding.",
        takeaways: [
            "Clarity of voice beats production gloss in intro films",
            "One honest minute outperforms three rehearsed ones",
            "Personal branding assets should be reusable everywhere",
        ],
        video: {
            kind: "file",
            src: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/5027b165d02e778b_lv_0_20261003215648.mp4",
            poster: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/e31801e80ab72f10_Neon%20AI%20Video%20Studio%20Banner.png",
        },
    },

    // ── COMPANY PROJECT ────────────────────────────────────────
    {
        type: "company",
        slug: "company-brand-film",
        title: "COMPANY BRAND FILM",
        category: "Company Project / Storytelling & Video Production",
        year: "2025",
        badge: "Company project",
        thumb: null,
        hero: null,
        gallery: [],
        cardDescription: "An in-house brand film for my company — a storytelling piece introducing the organisation through video production craft.",
        meta: {
            role: "Storytelling, Video Production",
            timeline: "In-house company project",
            status: "In-house company project",
            deliverables: "Company brand film",
        },
        overview:
            "A brand film produced as an in-house company project — a storytelling piece that introduces the organisation, its culture and its work through video.",
        concept:
            "A narrative arc for the organisation: where it started, the people behind the work and the value it delivers — told visually rather than told at people.",
        challenge:
            "Capturing an organisation's character honestly on film, balancing brand voice with genuine storytelling.",
        direction:
            "Documentary-rooted: real people, natural light and an editorial structure that builds trust as it moves.",
        moodNotes: [],
        workflow: [
            { step: "01", title: "Story Development", detail: "Shaped the organisation's narrative arc and interview themes." },
            { step: "02", title: "Production", detail: "Filmed the people, spaces and moments that carry the story." },
            { step: "03", title: "Edit", detail: "Built the narrative in the cut: origin, people, value." },
            { step: "04", title: "Delivery", detail: "Final brand film delivered for internal and external use." },
        ],
        tools: ["Videography", "Editing"],
        contribution:
            "Handled storytelling and video production for the film — from concept and scripting through filming and the final edit.",
        takeaways: [
            "People make the strongest brand-film narrators",
            "Story structure first, footage second",
            "Honesty scales better than polish in brand storytelling",
        ],
        video: {
            kind: "file",
            src: "https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/5230c20c97f6dfc0_lv_0_20261201213112.mp4",
            poster: null,
        },
    },
];

export const labItems = [
    {
        id: "lab-1",
        title: "LUMINESCENT ORGANIC HYBRIDS",
        tag: "experimental-visuals",
        tagLabel: "Experimental AI Visuals",
        aspect: "aspect-[4/5]",
        image: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/d413fcb5210e5c02d3246d0fe59799c9f0d958a3fd01439960574c9dd1531eee.jpeg",
        concept: "Bioluminescent deep-sea flora intertwined with synthetic titanium wires",
        engine: "Generative still",
    },
    {
        id: "lab-2",
        title: "OBSIDIAN MONOLITH TEMPLE",
        tag: "ai-environments",
        tagLabel: "AI Environments",
        aspect: "aspect-[16/9]",
        image: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/db86f2cc9c9188f6b4be41672fc23b7eb669c6fec36a0326ad6aa7b6eacc322d.jpeg",
        concept: "Brutalist obsidian architecture under a low red sun in a dust storm",
        engine: "Generative environment",
    },
    {
        id: "lab-3",
        title: "IDENTITY RETENTION STUDY",
        tag: "character-consistency",
        tagLabel: "Character Consistency",
        aspect: "aspect-[4/5]",
        image: "https://images.unsplash.com/photo-1633273920553-828db63fc2e2?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000",
        concept: "Holding identity and wardrobe geometry across multiple generated setups",
        engine: "Reference-locked pass",
    },
    {
        id: "lab-4",
        title: "FERROFLUID CHOREOGRAPHY",
        tag: "image-to-video",
        tagLabel: "Image-to-Video",
        aspect: "aspect-square",
        image: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/b8d23b56c24fbb5aca653eab3f4979029c37956d5b24b013b76a71d736a558d7.jpeg",
        concept: "Magnetic liquid erupting into spires, synced to sub-bass rhythm",
        engine: "Image-to-video",
    },
    {
        id: "lab-5",
        title: "NEON SHADOW DRIFT",
        tag: "motion-graphics",
        tagLabel: "Motion Graphics",
        aspect: "aspect-[4/5]",
        image: "https://images.unsplash.com/photo-1639323252699-23cd48cccea6?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000",
        concept: "Kinetic typography deconstructed in wet neon reflections",
        engine: "Motion study",
    },
    {
        id: "lab-6",
        title: "SPECTRAL REFRACTION MESH",
        tag: "generative-techniques",
        tagLabel: "Generative Techniques",
        aspect: "aspect-[4/5]",
        image: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/51476ee539131ba0b365f56a40ae1224d408618d29de77ff7942953c14fb82fb.jpeg",
        concept: "Prismatic light beams passing through a woven synthetic micro-mesh",
        engine: "Generative still",
    },
];

export const labFilters = [
    { id: "all", label: "All Experiments" },
    { id: "experimental-visuals", label: "Experimental Visuals" },
    { id: "ai-environments", label: "AI Environments" },
    { id: "character-consistency", label: "Character Consistency" },
    { id: "image-to-video", label: "Image-to-Video" },
    { id: "motion-graphics", label: "Motion Graphics" },
    { id: "generative-techniques", label: "Generative Techniques" },
];

export const aboutImage =
    "https://images.unsplash.com/photo-1779444480588-77001f36871b?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200";
