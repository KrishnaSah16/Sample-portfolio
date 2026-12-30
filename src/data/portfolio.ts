export interface ClientProject {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  scope: string;
  metric: string;
  description: string;
  liveUrl: string;
  githubUrl: string;
  techStack: string[];
  previewGradient: string;
  previewType: "nebula" | "aurelia" | "kuro" | "veloce" | "solstice" | "monolith";
  thumbnailUrl: string;
  row: 0 | 1 | 2;
}

export interface GitHubProject {
  id: string;
  name: string;
  problem: string;
  stars: string;
  forks: string;
  lighthouse: string;
  stack: string[];
  url: string;
  architectureHighlight: string;
  thumbnailUrl: string;
  row: 0 | 1 | 2;
}

export interface CreatorPiece {
  id: string;
  title: string;
  platform: "YouTube" | "Instagram" | "Brand Collab";
  metrics: string;
  durationOrFormat: string;
  description: string;
  watchUrl: string;
  gearOrStack: string[];
  previewGradient: string;
  previewType: "yt-essay" | "desk-setup" | "sponsor" | "motion-vfx" | "tokyo-walk" | "yt-essay2";
  thumbnailUrl: string;
  row: 0 | 1 | 2;
}

export interface TechSkill {
  name: string;
  level: number;
  proof: string;
}

export interface SkillCategory {
  category: string;
  skills: TechSkill[];
}

export interface PortfolioData {
  persona: {
    name: string;
    titleUnified: string;
    location: string;
    availability: string;
    bio: string;
    stats: {
      clientWorks: string;
      lighthouseAvg: string;
      totalViews: string;
      subscribers: string;
    };
  };
  clientProjects: ClientProject[];
  githubProjects: GitHubProject[];
  creativeSkills: SkillCategory[];
  creatorPieces: CreatorPiece[];
}

export const CLIENT_PROJECTS: ClientProject[] = [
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
    previewType: "nebula",
    thumbnailUrl: "/thumbnails/tile-5.webp",
    row: 0,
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
    previewType: "aurelia",
    thumbnailUrl: "/thumbnails/tile-9.webp",
    row: 1,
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
    previewType: "kuro",
    thumbnailUrl: "/thumbnails/tile-12.webp",
    row: 1,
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
    previewType: "veloce",
    thumbnailUrl: "/thumbnails/tile-13.webp",
    row: 1,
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
    previewType: "solstice",
    thumbnailUrl: "/thumbnails/tile-14.webp",
    row: 1,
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
    previewType: "monolith",
    thumbnailUrl: "/thumbnails/tile-16.webp",
    row: 1,
  },
];

export const GITHUB_PROJECTS: GitHubProject[] = [
  {
    id: "spatial-router",
    name: "spatial-router-next",
    problem: "Eliminates jarring page reloads with buttery 3D spatial page transitions and shared element layoutId animations.",
    stars: "4.8k",
    forks: "410",
    lighthouse: "100 / 100",
    stack: ["TypeScript", "Next.js 15", "Motion"],
    url: "https://github.com/kaivance-dev/spatial-router-next",
    architectureHighlight: "Zero-latency route interceptor with GPU hardware layer promotion.",
    thumbnailUrl: "/thumbnails/tile-6.webp",
    row: 0,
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
    architectureHighlight: "Dynamic CSS custom property injector running on root HTML tag.",
    thumbnailUrl: "/thumbnails/tile-5.webp",
    row: 0,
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
    architectureHighlight: "Trigonometric card placement with rotateY and translateZ depth.",
    thumbnailUrl: "/thumbnails/tile-7.webp",
    row: 0,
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
    architectureHighlight: "Optimized transform stream buffer with throttled React re-renders.",
    thumbnailUrl: "/thumbnails/tile-7.webp",
    row: 0,
  },
];

export const CREATOR_PIECES: CreatorPiece[] = [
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
    previewType: "yt-essay",
    thumbnailUrl: "/thumbnails/tile-18.webp",
    row: 2,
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
    previewType: "desk-setup",
    thumbnailUrl: "/thumbnails/tile-21.webp",
    row: 2,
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
    previewType: "sponsor",
    thumbnailUrl: "/thumbnails/tile-24.webp",
    row: 2,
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
    previewType: "motion-vfx",
    thumbnailUrl: "/thumbnails/tile-19.webp",
    row: 2,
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
    previewType: "tokyo-walk",
    thumbnailUrl: "/thumbnails/tile-22.webp",
    row: 2,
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
    previewType: "yt-essay",
    thumbnailUrl: "/thumbnails/tile-17.webp",
    row: 2,
  },
];