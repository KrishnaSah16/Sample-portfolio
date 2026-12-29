export interface RealmData {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  accentColor: string; // Tailwind color classes e.g. cyan, amber, emerald, indigo, terracotta, silver
  accentHex: string;
  kpiTag: string;
  description: string;
}

export const REALMS: RealmData[] = [
  {
    id: 1,
    slug: "tech-strategy",
    title: "Tech & Strategy Skillset",
    subtitle: "Frontend Architecture, Full-Stack Systems & CRO Strategy",
    accentColor: "cyan",
    accentHex: "#06b6d4",
    kpiTag: "16 Core Skills • 99.4 Avg Vitals",
    description: "Deep interactive breakdown of technical stack proficiency (Next.js, TypeScript, GPU 3D, PostgreSQL) combined with non-technical mastery (Technical SEO, Client Discovery, CRO).",
  },
  {
    id: 2,
    slug: "creative-soft",
    title: "Creative & Soft Skillset",
    subtitle: "Cinematography, Retention Editing & Audience Psychology",
    accentColor: "amber",
    accentHex: "#f59e0b",
    kpiTag: "12 Creative Flows • 68% Avg Retention",
    description: "Cinematic 4K camera rigging, high-retention video editing workflows, sound design, public speaking, and cross-functional leadership.",
  },
  {
    id: 3,
    slug: "github-lab",
    title: "GitHub & Build Lab",
    subtitle: "Verified Repositories, Telemetry & Architecture Proofs",
    accentColor: "emerald",
    accentHex: "#10b981",
    kpiTag: "4.8K+ Stars • 100 Lighthouse Proofs",
    description: "Detailed showcase of open-source engineering packages with simulated repo telemetry, architecture highlights, and direct GitHub verification links.",
  },
  {
    id: 4,
    slug: "client-works",
    title: "Client Works & Case Studies",
    subtitle: "Production SaaS, D2C E-Commerce & Luxury Web Experiences",
    accentColor: "indigo",
    accentHex: "#6366f1",
    kpiTag: "+184% Avg Conv. • 6 Enterprise Ships",
    description: "Interactive showcase of 6 fictional client websites with crisp preview mockups, vertical KPI rails, client briefs, and direct Visit Live Site links.",
  },
  {
    id: 5,
    slug: "creator-studio",
    title: "Creator Studio & Visual Reels",
    subtitle: "YouTube Video Essays, Instagram Visuals & Brand Collabs",
    accentColor: "rose",
    accentHex: "#f43f5e",
    kpiTag: "18M+ Total Views • 145K Subs",
    description: "Featured YouTube deep-dives, Instagram cinematic reels, retention metrics, and gear stacks used for high-impact creator media.",
  },
  {
    id: 6,
    slug: "connect-nexus",
    title: "Connect & Social Nexus",
    subtitle: "Professional Lane & Creator Brand Lane Hub",
    accentColor: "zinc",
    accentHex: "#e4e4e7",
    kpiTag: "Dual-Lane Routing • Instant Inquiries",
    description: "Unified contact and social hub organized cleanly into professional/client lane (LinkedIn, GitHub, Email) and creator/brand lane (YouTube, Instagram).",
  },
];

export const PORTFOLIO_DATA = {
  persona: {
    name: "Kai Vance",
    titleUnified: "Creative Technologist, Full-Stack Builder & Visual Creator",
    location: "San Francisco, CA & Tokyo, Japan",
    availability: "Available for Q2/Q3 Architectural & Creative Directorship",
    bio: "Operating at the bleeding edge where high-performance distributed systems meet cinematic storytelling. Shipped 24+ enterprise web architectures and cultivated 145K+ subscribers across global creator channels.",
    stats: {
      clientWorks: "24+ Ships",
      lighthouseAvg: "99.4 Avg",
      totalViews: "18.4M+",
      subscribers: "145K+"
    }
  },

  realms: REALMS,

  techSkills: [
    {
      category: "Frontend & Spatial Engineering",
      skills: [
        { name: "Next.js App Router & React 19", level: 98, proof: "Shipped 15+ Enterprise SPAs" },
        { name: "TypeScript Strict & State Architecture", level: 95, proof: "Zero-runtime type bugs" },
        { name: "GPU 3D & Framer Motion Choreography", level: 92, proof: "Awwwards SOTD Contender" },
        { name: "Tailwind CSS & Design Systems", level: 99, proof: "Custom 3-layer token pipeline" }
      ]
    },
    {
      category: "Full-Stack, Cloud & AI Systems",
      skills: [
        { name: "PostgreSQL, Prisma & Redis", level: 90, proof: "Sub-10ms query latencies" },
        { name: "Node.js, GraphQL & Edge APIs", level: 94, proof: "99.99% uptime microservices" },
        { name: "AI Agent Workflows & LLM Integration", level: 88, proof: "Custom RAG & automation pipelines" },
        { name: "Vercel, AWS & Docker DevOps", level: 91, proof: "Automated CI/CD zero-downtime" }
      ]
    },
    {
      category: "Non-Tech Strategy & CRO",
      skills: [
        { name: "Technical SEO & Core Web Vitals", level: 96, proof: "100 Lighthouse benchmark" },
        { name: "Client Discovery & Architectural Roadmapping", level: 94, proof: "Led $2M+ client scopes" },
        { name: "Conversion Rate Optimization (CRO)", level: 91, proof: "+184% avg client conversion" },
        { name: "Cross-Functional Engineering Leadership", level: 95, proof: "Managed 12-person pods" }
      ]
    }
  ],

  creativeSkills: [
    {
      category: "Cinematography & Visual Directorship",
      skills: [
        { name: "4K Cinema Camera Rigging & Lighting", level: 96, proof: "Sony FX6 & RED Raptor workflows" },
        { name: "High-Retention Video Editing (Premiere/Resolve)", level: 98, proof: "68% average audience retention" },
        { name: "Motion Graphics & After Effects Compositing", level: 94, proof: "Custom kinetic typography presets" },
        { name: "Color Grading & Log Workflow", level: 92, proof: "Cinematic Rec.709 & ACES pipelines" }
      ]
    },
    {
      category: "Soft Skills & Audience Psychology",
      skills: [
        { name: "Spatial Audio & Soundscape Layering", level: 90, proof: "Dolby Atmos sound design" },
        { name: "Narrative Pacing & Hook Architecture", level: 97, proof: "18.4M+ organic video views" },
        { name: "Brand Partnership Negotiation", level: 93, proof: "$500K+ sponsored integrations" },
        { name: "Community Building & Public Speaking", level: 95, proof: "145K active global subscribers" }
      ]
    }
  ],

  githubProjects: [
    {
      id: "spatial-router",
      name: "spatial-router-next",
      problem: "Eliminates jarring page reloads with buttery 3D spatial page transitions and shared element layoutId animations.",
      stars: "4.8k",
      forks: "410",
      lighthouse: "100 / 100",
      stack: ["TypeScript", "Next.js 15", "Motion"],
      url: "https://github.com/kaivance-dev/spatial-router-next",
      architectureHighlight: "Zero-latency route interceptor with GPU hardware layer promotion."
    },
    {
      id: "tailwind-tokens",
      name: "dual-mode-token-system",
      problem: "Manages dual-branding CSS variables with instantaneous theme switching and zero hydration flicker.",
      stars: "3.2k",
      forks: "285",
      lighthouse: "99 / 100",
      stack: ["Tailwind v4", "CSS Vars", "React"],
      url: "https://github.com/kaivance-dev/dual-mode-token-system",
      architectureHighlight: "Dynamic CSS custom property injector running on root HTML tag."
    },
    {
      id: "gpu-curved-gallery",
      name: "curved-stage-carousel",
      problem: "Solves flat boring carousels by implementing a true 3D CSS perspective cylindrical arc with touch physics.",
      stars: "6.1k",
      forks: "720",
      lighthouse: "100 / 100",
      stack: ["React", "CSS 3D", "Pointer Events"],
      url: "https://github.com/kaivance-dev/curved-stage-carousel",
      architectureHighlight: "Trigonometric card placement with rotateY and translateZ depth."
    },
    {
      id: "ai-prompt-engine",
      name: "stream-prompt-orchestrator",
      problem: "Streamlines LLM streaming responses with client-side markdown parsing and automatic syntax highlighting.",
      stars: "2.9k",
      forks: "190",
      lighthouse: "98 / 100",
      stack: ["Next.js", "Vercel AI", "Prisma"],
      url: "https://github.com/kaivance-dev/stream-prompt-orchestrator",
      architectureHighlight: "Optimized transform stream buffer with throttled React re-renders."
    }
  ],

  clientProjects: [
    {
      id: "nebula-cloud",
      title: "Nebula Cloud Console",
      client: "Nebula Distributed Systems",
      category: "Cloud Infrastructure SaaS",
      year: "2026",
      scope: "Full-Stack Architecture & Real-Time Topology Visualizer",
      metric: "99.9% Uptime • 45K Active Clusters",
      description: "Engineered a real-time Kubernetes cluster topology map using WebGL/CSS 3D perspective grids and server-sent events for zero-lag infrastructure monitoring.",
      liveUrl: "https://nebulacloud-sample.dev",
      githubUrl: "https://github.com/kaivance-dev/nebula-cluster-engine",
      techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "PostgreSQL"],
      previewGradient: "from-cyan-950 via-slate-900 to-blue-950",
      previewType: "nebula"
    },
    {
      id: "aurelia-architecture",
      title: "Aurelia Studio Experience",
      client: "Aurelia Tokyo & Zurich",
      category: "Luxury Architectural Firm",
      year: "2025",
      scope: "Immersive Portfolio & 3D Interactive Floorplans",
      metric: "+210% Client Inquiry Conversion",
      description: "Designed a minimalist editorial web experience featuring custom architectural model viewers, smooth page transitions, and bi-lingual typography.",
      liveUrl: "https://aureliastudio-sample.design",
      githubUrl: "https://github.com/kaivance-dev/aurelia-spatial-viewer",
      techStack: ["React", "Next.js", "Three.js", "Tailwind CSS", "Sanity CMS"],
      previewGradient: "from-zinc-900 via-neutral-900 to-stone-950",
      previewType: "aurelia"
    },
    {
      id: "kuro-coffee",
      title: "Kuro Roasters Global",
      client: "Kuro Specialty Coffee Tokyo",
      category: "D2C E-Commerce & Subscription",
      year: "2026",
      scope: "Headless Shopify Storefront & Taste Profiler AI",
      metric: "$1.4M ARR • 18% Sub. Retention",
      description: "Built a lightning-fast headless e-commerce experience with Stripe checkout, personalized coffee taste quizzes, and lightning-fast edge caching.",
      liveUrl: "https://kurocoffee-sample.shop",
      githubUrl: "https://github.com/kaivance-dev/kuro-headless-shop",
      techStack: ["Next.js", "Shopify Storefront API", "Tailwind CSS", "Stripe", "Redis"],
      previewGradient: "from-amber-950 via-zinc-900 to-stone-950",
      previewType: "kuro"
    },
    {
      id: "veloce-fintech",
      title: "Veloce Wealth OS",
      client: "Veloce Capital Partners",
      category: "Fintech & Portfolio Analytics",
      year: "2025",
      scope: "Real-Time Asset Dashboard & Secure Auth Portal",
      metric: "$850M Assets Tracked • 0 Security Incidents",
      description: "Developed an ultra-secure wealth management portal with biometric authentication mockups, live candlestick charting, and encrypted PDF report generators.",
      liveUrl: "https://velocefintech-sample.app",
      githubUrl: "https://github.com/kaivance-dev/veloce-wealth-os",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "PostgreSQL"],
      previewGradient: "from-blue-950 via-slate-900 to-indigo-950",
      previewType: "veloce"
    },
    {
      id: "solstice-ai",
      title: "Solstice AI Copilot",
      client: "Solstice Generative Labs",
      category: "AI Productivity Workspace",
      year: "2026",
      scope: "Streaming LLM Interface & Prompt Playground",
      metric: "120K Monthly Active Devs",
      description: "Created a fluid generative AI workspace featuring markdown streaming, syntax highlighting, keyboard shortcut command palettes, and custom prompt templates.",
      liveUrl: "https://solsticeai-sample.ai",
      githubUrl: "https://github.com/kaivance-dev/solstice-ai-workspace",
      techStack: ["Next.js", "OpenAI SDK", "Tailwind CSS", "Framer Motion", "Vercel AI SDK"],
      previewGradient: "from-violet-950 via-purple-950 to-slate-900",
      previewType: "solstice"
    },
    {
      id: "monolith-sound",
      title: "Monolith Spatial Audio",
      client: "Monolith Records Los Angeles",
      category: "Music & Immersive Media",
      year: "2025",
      scope: "Web Audio Synthesizer & Vinyl Pre-Order Portal",
      metric: "4.8M Stream Hours • 99 Lighthouse Score",
      description: "Crafted an audio-reactive web experience with real-time waveform visualizers, custom vinyl record shaders, and seamless checkout flows.",
      liveUrl: "https://monolithsound-sample.audio",
      githubUrl: "https://github.com/kaivance-dev/monolith-spatial-audio",
      techStack: ["Next.js", "Web Audio API", "Tailwind CSS", "Canvas 2D", "Stripe"],
      previewGradient: "from-neutral-950 via-zinc-900 to-stone-900",
      previewType: "monolith"
    }
  ],

  creatorPieces: [
    {
      id: "yt-spatial-arch",
      title: "Building an Awwwards-Winning Spatial UI in Next.js 15",
      platform: "YouTube",
      metrics: "340K Views • 71% Retention • 14K Likes",
      durationOrFormat: "24:18 Documentary Essay",
      description: "A deep-dive technical breakdown into GPU-accelerated CSS 3D perspective choreography, Framer Motion springs, and building immersive web portals.",
      watchUrl: "https://youtube.com/@kaivance-sample-spatial",
      gearOrStack: ["Sony FX6", "DaVinci Resolve", "Next.js 15", "Framer Motion"],
      previewGradient: "from-red-950 via-stone-900 to-neutral-950",
      previewType: "yt-essay"
    },
    {
      id: "ig-tokyo-desk",
      title: "Tokyo Minimalist Creator Desk Setup & Workflow Tour",
      platform: "Instagram",
      metrics: "1.2M Reach • 45K Saves • 9.8K Shares",
      durationOrFormat: "90s Cinematic Reel",
      description: "An aesthetic showcase of my Shibuya studio desk, custom mechanical keyboards, dual-monitor vertical coding workflow, and ambient lighting.",
      watchUrl: "https://instagram.com/kaivance.sample.creatives",
      gearOrStack: ["RED Raptor", "Anamorphic Lens", "Custom Keychron", "Nanlite Tubelights"],
      previewGradient: "from-amber-950 via-orange-950 to-stone-950",
      previewType: "desk-setup"
    },
    {
      id: "brand-vercel-collab",
      title: "Engineering the Future of Edge-Computed Frontend Apps",
      platform: "Brand Collab",
      metrics: "Official Keynote Sponsor • 85K Engagements",
      durationOrFormat: "Fireside Chat & Live Coding",
      description: "Partnered with cloud infrastructure leaders to deliver a live masterclass on streaming React server components and edge rendering optimization.",
      watchUrl: "https://youtube.com/@kaivance-sample-sponsor",
      gearOrStack: ["Vercel Edge", "React Server Components", "TypeScript", "ProRes RAW"],
      previewGradient: "from-zinc-950 via-slate-900 to-cyan-950",
      previewType: "sponsor"
    },
    {
      id: "yt-motion-physics",
      title: "The Physics of Delight: Why Micro-Interactions Matter",
      platform: "YouTube",
      metrics: "190K Views • 65% Retention • 8.2K Likes",
      durationOrFormat: "18:45 Essay",
      description: "Analyzing Apple HIG and Material Design principles through the lens of modern React spring physics and gesture choreography.",
      watchUrl: "https://youtube.com/@kaivance-sample-physics",
      gearOrStack: ["After Effects", "Framer", "React", "Shadcn UI"],
      previewGradient: "from-orange-950 via-amber-950 to-stone-900",
      previewType: "motion-vfx"
    },
    {
      id: "ig-shibuya-walk",
      title: "Late Night Code & Ramen in Shibuya — Tokyo VLOG",
      platform: "Instagram",
      metrics: "890K Reach • 32K Likes • 2.1K Comments",
      durationOrFormat: "60s Aesthetic Reel",
      description: "A cinematic slice-of-life capturing the intersection of late-night coding sessions in Tokyo office towers and traditional ramen alleyways.",
      watchUrl: "https://instagram.com/kaivance.sample.tokyo",
      gearOrStack: ["Sony A7S III", "DJI Ronin", "Lo-Fi Soundscapes"],
      previewGradient: "from-stone-950 via-neutral-900 to-zinc-900",
      previewType: "tokyo-walk"
    },
    {
      id: "yt-career-tech",
      title: "How to Transition from Junior Dev to Principal Creative Technologist",
      platform: "YouTube",
      metrics: "420K Views • 74% Retention • 22K Likes",
      durationOrFormat: "31:10 Masterclass",
      description: "A pragmatic roadmap covering portfolio strategy, negotiating equity, mastering UI design systems, and building an independent creator brand.",
      watchUrl: "https://youtube.com/@kaivance-sample-career",
      gearOrStack: ["Notion OS", "Excalidraw", "Bic Pen", "Keynote"],
      previewGradient: "from-yellow-950 via-amber-950 to-neutral-950",
      previewType: "yt-essay"
    }
  ]
};
