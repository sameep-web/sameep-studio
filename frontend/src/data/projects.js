// ─────────────────────────────────────────────────────────────
// CENTRAL PROJECT DATA — every project, case study and lab drop
// lives here. Replace media URLs with your real work, edit the
// copy freely, and add new projects by copying a block.
// All projects below are SELF-INITIATED / SPECULATIVE concepts
// using placeholder media — no client work is claimed.
// ─────────────────────────────────────────────────────────────

export const projects = [
    {
        slug: "flacko-made-to-move",
        title: "FLACKO: MADE TO MOVE",
        category: "AI Commercial / Footwear Advertising",
        year: "2025",
        badge: "Self-initiated concept",
        thumb: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/08554aa128d4e36dc22f4d635d1d2feaa24e31c4252ce55d161687d73a5deb8c.jpeg",
        hero: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/08554aa128d4e36dc22f4d635d1d2feaa24e31c4252ce55d161687d73a5deb8c.jpeg",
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
        video: null,
    },
    {
        slug: "perfume-campaign",
        title: "PERFUME CAMPAIGN",
        category: "Luxury Product Advertising",
        year: "2025",
        badge: "Self-initiated concept",
        thumb: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/d3f4bd7651d181aa8c8bcc17c473cfae8840644ce961edaa32dc1c989c82e7d8.jpeg",
        hero: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/d3f4bd7651d181aa8c8bcc17c473cfae8840644ce961edaa32dc1c989c82e7d8.jpeg",
        gallery: [
            "https://images.unsplash.com/photo-1598634222670-87c5f558119c?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
            "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/d3f4bd7651d181aa8c8bcc17c473cfae8840644ce961edaa32dc1c989c82e7d8.jpeg",
            "https://images.unsplash.com/photo-1615160460366-2c9a41771b51?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
        ],
        cardDescription: "A luxury light-refraction study: a fragrance bottle suspended over raw basalt, dusk rendered generatively.",
        meta: {
            role: "Concept, AI Imagery, Grade",
            timeline: "2-week self-initiated study",
            status: "Speculative — not client work",
            deliverables: "Campaign stills, mood film concept",
        },
        overview:
            "A luxury product study asking whether generative imagery can carry the material honesty of high-end fragrance advertising — glass, stone and light — without a physical set.",
        concept:
            "Dusk in a bottle. The campaign imagines warmth leaving the day: a faceted flacon resting on raw basalt, lit the way luxury houses light their heroes — one warm source, deep shadow, quiet gravity.",
        challenge:
            "AI models tend to over-decorate glass. The objective was restrained realism: accurate refraction, believable caustics on stone and a colour grade that whispers instead of shouting.",
        direction:
            "Minimal composition, maximal material. Warm rim light against near-black, generous negative space and slow vertical camera moves — restraint as the luxury signal.",
        moodNotes: ["Basalt & mineral textures", "Single-source rim lighting", "Slow vertical drift shots"],
        workflow: [
            { step: "01", title: "Material Study", detail: "Reference plates of real glass, basalt and haze to anchor the model's vocabulary." },
            { step: "02", title: "Hero Still Passes", detail: "Iterated prompt architecture on bottle geometry, caustics and rim light." },
            { step: "03", title: "Atmosphere Build", detail: "Layered haze and dust plates composited behind the hero for depth." },
            { step: "04", title: "Grade", detail: "Split-toned towards amber shadow warmth; blacks kept lifted but inky." },
            { step: "05", title: "Delivery Mockups", detail: "Cutdown crops for print, OOH and vertical feed placements." },
        ],
        tools: ["Google Flow", "Flux.1", "Magnific AI", "Photoshop", "After Effects"],
        contribution:
            "Conceived, generated and finished as a personal demonstration of AI product photography — from material research to final grade — with every asset replaceable by real client work.",
        takeaways: [
            "Material references matter more than style keywords",
            "Restraint in prompt detail preserves realism",
            "Grade last, always — it unifies otherwise inconsistent outputs",
        ],
        video: null,
    },
    {
        slug: "watch-commercial",
        title: "WATCH COMMERCIAL",
        category: "Product Commercial / Cinematic Production",
        year: "2024",
        badge: "Self-initiated concept",
        thumb: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/4a8225649a3cbeb7f904b5ee5777a5e966dc3a097566c0f9896e1fe756a03fbc.jpeg",
        hero: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/4a8225649a3cbeb7f904b5ee5777a5e966dc3a097566c0f9896e1fe756a03fbc.jpeg",
        gallery: [
            "https://images.unsplash.com/photo-1777457900943-7fd2f7c42529?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
            "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/4a8225649a3cbeb7f904b5ee5777a5e966dc3a097566c0f9896e1fe756a03fbc.jpeg",
            "https://images.unsplash.com/photo-1773615098146-2341d1b72997?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
        ],
        cardDescription: "An architecture-of-time study: mechanical macro detail and atmospheric smoke choreography, generated shot by shot.",
        meta: {
            role: "Direction, AI Generation, Edit",
            timeline: "2-week self-initiated study",
            status: "Speculative — not client work",
            deliverables: "30s spot concept, macro stills",
        },
        overview:
            "A cinematic product spot concept exploring watchmaking as architecture — gears as structure, smoke as weather — built entirely with generative multi-pass rendering.",
        concept:
            "The film treats a mechanical movement like a building at dawn: slow reveals, deep depth, smoke drifting across the balance wheel as if weather crossing a skyline.",
        challenge:
            "Mechanical detail is unforgiving — AI hallucinates gears and bridges easily. The goal was macro credibility across a 30-second structure without a single live-action frame.",
        direction:
            "Museum-lighting minimalism: cold steel tones against warm ember accents, symmetrical compositions and a sound design of ticks that behave like percussion.",
        moodNotes: ["Macro horology photography", "Smoke & atmosphere studies", "Percussive sound design"],
        workflow: [
            { step: "01", title: "Horology Research", detail: "Built a reference library of movement macro photography to guide anatomy." },
            { step: "02", title: "Macro Generation", detail: "Prompted for plausible gear trains and jewel bearings across multiple passes." },
            { step: "03", title: "Smoke Simulation", detail: "Generated atmospheric plates and matched drift direction to the edit's rhythm." },
            { step: "04", title: "Percussive Edit", detail: "Cut on tick accents; every shot change lands on the mechanical beat." },
            { step: "05", title: "Finishing", detail: "Contrast-first grade, subtle anamorphic flare, film grain overlay." },
        ],
        tools: ["Veo", "Kling AI", "Claude Code", "DaVinci Resolve"],
        contribution:
            "A fully self-initiated demonstration of AI cinematic production for hard-surface products, produced to explore where generative tools still break — and how to hide it.",
        takeaways: [
            "Mechanical anatomy needs reference-locking before generation",
            "Sound design carries perceived production value",
            "Symmetry is the fastest route to 'expensive'",
        ],
        video: null,
    },
    {
        slug: "skincare-campaign",
        title: "SKINCARE CAMPAIGN",
        category: "Beauty / AI Product Creative",
        year: "2024",
        badge: "Self-initiated concept",
        thumb: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/92a19ced434b7996bf058fa715a650ddf9b89eb27e47550ce445114e36dc6531.jpeg",
        hero: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/92a19ced434b7996bf058fa715a650ddf9b89eb27e47550ce445114e36dc6531.jpeg",
        gallery: [
            "https://images.unsplash.com/photo-1779556507342-7951f64a3b86?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
            "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/92a19ced434b7996bf058fa715a650ddf9b89eb27e47550ce445114e36dc6531.jpeg",
            "https://images.unsplash.com/photo-1773011094509-ba777601b582?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
        ],
        cardDescription: "Moisture physics and botanical still-life: ethereal droplets, mineral micro-textures and tactile glass packaging.",
        meta: {
            role: "Creative Direction, AI Imagery",
            timeline: "10-day self-initiated study",
            status: "Speculative — not client work",
            deliverables: "Campaign stills, texture library",
        },
        overview:
            "A beauty campaign study testing whether generative imagery can capture the tactile vocabulary of modern skincare — droplet physics, botanicals and packaging that feels touchable.",
        concept:
            "Hydration rendered as an event. Every frame freezes a moment of moisture — a droplet mid-fall, a ripple in serum — so the product feels like the source of the physics around it.",
        challenge:
            "Liquid behaviour is where AI most often lies. The objective was droplets with believable surface tension, refraction and weight — plus packaging consistent enough to sit across a campaign set.",
        direction:
            "Clean botanical minimalism against deep shadow: glass, water and leaf, lit soft and warm. A calm counterpoint to the louder beauty-feed aesthetic.",
        moodNotes: ["Macro droplet physics", "Botanical still-life", "Soft warm gradient lighting"],
        workflow: [
            { step: "01", title: "Texture Library", detail: "Generated a library of droplet, ripple and condensation plates for reuse." },
            { step: "02", title: "Packaging Consistency", detail: "Fixed form, material and label geometry across the set with locked references." },
            { step: "03", title: "Hero Compositions", detail: "Built hero stills around single moments of moisture physics." },
            { step: "04", title: "Botanical Integration", detail: "Silhouetted foliage layered into shadow for depth without noise." },
            { step: "05", title: "Campaign Cutdowns", detail: "Adapted heroes to feed, story and e-commerce crops." },
        ],
        tools: ["Midjourney v6.1", "Runway Gen-3", "Canva", "Topaz Video AI"],
        contribution:
            "Produced end-to-end as a personal beauty-category study — the full campaign visual language was generated, graded and packaged with zero photography.",
        takeaways: [
            "Physics accuracy is a prompt-vocabulary problem",
            "Lock packaging geometry before generating scenes",
            "A texture library compounds across every future project",
        ],
        video: null,
    },
    {
        slug: "ugc-social-content",
        title: "UGC & SOCIAL CONTENT",
        category: "Social Media / Short-form Video",
        year: "2024",
        badge: "Experimental pipeline",
        thumb: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/49958d63310f1b538b59375e153f444b96aecc7bbefd34a5b132372330ca3c05.jpeg",
        hero: "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/49958d63310f1b538b59375e153f444b96aecc7bbefd34a5b132372330ca3c05.jpeg",
        gallery: [
            "https://images.unsplash.com/photo-1639323252699-23cd48cccea6?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
            "https://static.prod-images.emergentagent.com/jobs/3ba630d0-eb76-4848-9c61-357f6e46c00f/images/49958d63310f1b538b59375e153f444b96aecc7bbefd34a5b132372330ca3c05.jpeg",
            "https://images.unsplash.com/photo-1673539554001-8c1a1fae1694?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
        ],
        cardDescription: "A 9:16 short-form creative pipeline: hook sequencing, kinetic captions and algorithm-paced editing.",
        meta: {
            role: "Strategy, Production, Edit",
            timeline: "Ongoing personal pipeline",
            status: "Experimental — framework demo",
            deliverables: "Vertical ad concepts, hook library, caption system",
        },
        overview:
            "An experimental framework for short-form advertising: a repeatable pipeline that takes a product idea from hook research to finished vertical cuts, optimised for retention rather than polish.",
        concept:
            "Treat the first two seconds as the whole brief. The framework sequences hooks — visual, textual and sonic — before any footage is generated, then builds the edit around the strongest pattern.",
        challenge:
            "Short-form demands volume without losing voice. The objective was a pipeline that produces consistent, on-brand vertical content fast enough to keep pace with a feed calendar.",
        direction:
            "Native-to-platform energy: handheld textures, kinetic captions and hard cuts — deliberately less 'cinematic', more 'inevitable scroll-stopping'.",
        moodNotes: ["Neon creator-studio lighting", "Kinetic caption typography", "Hard-cut pacing"],
        workflow: [
            { step: "01", title: "Hook Research", detail: "Pattern-mined opening frames across the niche into a hook library." },
            { step: "02", title: "Script & Storyboard", detail: "Two-second beats scripted before any production begins." },
            { step: "03", title: "Vertical Generation", detail: "9:16-first AI generation with platform-native framing." },
            { step: "04", title: "Kinetic Assembly", detail: "Captions, sound and cuts assembled in CapCut with a reusable template." },
            { step: "05", title: "Batch Export", detail: "Multi-platform variants exported in a single automated pass." },
        ],
        tools: ["CapCut", "HeyGen", "ElevenLabs", "Kling AI", "Claude Code"],
        contribution:
            "A personal framework built and iterated on self-initiated content — demonstrating a system for volume short-form production, ready to be pointed at real briefs.",
        takeaways: [
            "Hooks are strategy, not decoration",
            "Templates are what make volume sustainable",
            "9:16-first framing beats cropped 16:9 every time",
        ],
        video: null,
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
