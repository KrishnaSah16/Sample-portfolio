# sample-dual-portfolio — Development Walkthrough

**Running at:** `http://localhost:3001`

---

## 🏠 Page Overview

### 1. **Portal Hero** — Entry Point
- **URL path:** `/`
- **Visual:** Pitch-dark obsidian viewport (`#07070A`) with subtle ambient radial depth
- **Centerpiece:** Rotating 3D circular orbital ring with 12 miniature preview tiles (6 Professional / 6 Creator)
- **Interaction:** 
  - Click **"Enter Professional"** → scale-through warp animation expands ring outward, lands inside Professional realm
  - Click **"Enter Creator"** → same animation into Creator realm
  - Scroll past hero threshold → triggers same warp animation
- **HUD Telemetry:** System status + location + subscriber count displayed in top corners

### 2. **Spatial Navbar HUD** — Persistent
- **Sticky** top bar with glassmorphic background (`bg-[#07070A]/80 backdrop-blur-xl`)
- **Brand:** "KV" wordmark with mode badge (PRO / CREATOR)
- **Mode Toggle Pill:** Animated gradient transform on hover (`layoutId="activeModePill"`)
- **Right Actions:**
  - **Professional mode:** LinkedIn, GitHub, Email/Book-a-Call CTA
  - **Creator mode:** YouTube Channel, Instagram Visual Grid, Brand Sponsorship CTA
  - **Strict isolation:** Each mode exclusively shows its respective socials

### 3. **Professional Realm** (default landing)
- **Executive Overview & Reach Strip:**
  - Name: Kai Vance
  - Title: Creative Technologist & Principal Full-Stack Engineer
  - Location: San Francisco, CA & Tokyo, Japan
  - Availability: Available for Q2/Q3 Architectural & Creative Directorship
  - Telemetry cards: Client Ships (24+), Lighthouse Avg (99.4 Avg)
- **3D Curved Stage Gallery:**
  - 6 client projects across curved cylindrical multi-row arc
  - Drag horizontally, scroll, or hover to pause
  - Each card: website mockup preview, client name, deliverable scope, proof metric
  - Click opens Proof Spotlight Modal
- **Skill Matrix:** Interactive tabs (Technical & Business | Creative & Soft)
  - Proficiency progress bars with proof tags
  - Example: Next.js App Router & React (98% Proficiency • Shipped 15+ Enterprise SPAs)
- **GitHub Proof Grid:** 4 open-source repositories with stars/forks badges, architecture highlights
  - spatial-router-next, dual-mode-token-system, curved-stage-carousel, stream-prompt-orchestrator
- **Social Hub:** LinkedIn + GitHub + Email (strictly isolated — no Instagram/YouTube)

### 4. **Creator Realm** (toggle from Professional)
- **Creator Manifesto & Reach Strip:**
  - Title: Visual Storyteller & High-Retention Creator
  - YouTube: 145K+ subscribers • 18.4M+ total views • 68.2% avg retention
  - Instagram: 82K+ followers
  - Telemetry: 18M+ views, $500K+ sponsored integrations
- **3D Curved Stage Gallery:**
  - 6 featured creator pieces (YouTube essays, Instagram reels, desk setups, brand collabs, motion experiments, Tokyo walks)
  - Warm amber/terracotta stage lighting, focal center pedestal glow
- **Skill Matrix:** Interactive tabs (Creative Skills | Soft Skills)
  - Cinematography & Framing (96% • Sony FX6 & RED Raptor workflows)
  - Narrative Pacing & Hook Architecture (97% • 18.4M+ organic video views)
- **Social Hub:** YouTube Channel Card + Instagram Visual Grid Card + Brand Sponsorship CTA
  - Strict isolation: YouTube & Instagram only in Creator mode

### 5. **Mode Switching**
- Click the **Professional ⇉ Creator pill** in the Spatial Navbar
- Animation transforms CSS custom properties:
  - Accent hue, ambient stage glow, surface border tint
  - Page sections transition via `AnimatePresence` with directional choreography
- Footer portal links:
  - Professional → *"Explore the Creator Side →"*
  - Creator → *"Switch to Professional Portfolio →"*

### 6. **Proof Spotlight Modal**
- Open by clicking any gallery card or GitHub proof
- **Cinema-grade dark overlay** (`bg-black/80 backdrop-blur-md`)
- **Content:**
  - Project title + category/year badges
  - Description & architecture overview
  - KPI metrics rail (verified outcome/reach, 100% Production Ready badge)
  - Tech stack / gear & software stack tags
- **Primary actions:**
  - **"Visit Live Client Site →"** (Professional) / **"Watch on YouTube / Instagram →"** (Creator)
  - **"GitHub Repo →"** (opens adapted repo details)
- **Close:** X button or overlay click

### 7. **Responsive Behavior**
- **Mobile (< 768px):**
  - Orbital ring tiles stack vertically with reduced radius
  - Gallery cards stack into single-column scroll
  - Touch-draggable 3D coverflow/snap carousel (60fps)
  - Mode toggle pill remains accessible
  - Skill matrix cards stack vertically
- **Desktop (1440px+):**
  - Full 12-tile orbital ring at larger radius
  - 3-column gallery grid
  - Expanded touch target sizes

### 8. **Reduced Motion Support**
- `MotionConfig reducedMotion="user"` at root
- Orbital ring animation respects `prefers-reduced-motion` (diminished, not removed)
- Hover scales and transitions degrade gracefully
- All focus-visible states remain functional

---

## 🔧 How to Swap in Real Personal Data

**File:** `src/data/portfolio.ts`

Every fictional element is centralized in one file with strict TypeScript interfaces:

### Professional Mode Data
| Section | What to Replace | Example Format |
| :--- | :--- | :--- |
| `persona.name` | Your name | `"Your Name"` |
| `persona.titleProfessional` | Your professional title | `"Your Title"` |
| `persona.bioProfessional` | Your professional bio | `"Your bio..."` |
| `persona.statsProfessional.clientWorks` | Client ships count | `"12+ Ships"` |
| `persona.statsProfessional.lighthouseAvg` | Lighthouse score | `"98.5 Avg"` |
| `clientProjects[]` | Your 6 client projects | See existing format (client, category, year, scope, metric, description, liveUrl, githubUrl, techStack, previewGradient, previewType) |
| `professionalSkills[]` | Your skill categories | See format (title, skills array with name, level %, proof) |

### Creator Mode Data
| Section | What to Replace | Example Format |
| :--- | :--- | :--- |
| `persona.titleCreator` | Your creator title | `"Visual Storyteller"` |
| `persona.bioCreator` | Your creator bio | `"Your creator bio..."` |
| `persona.statsCreator.youtubeSubs` | YouTube subscriber count | `"145K+"` |
| `persona.statsCreator.instagramFollowers` | Instagram follower count | `"82K+"` |
| `persona.statsCreator.totalViews` | Total view count | `"18.4M+"` |
| `persona.statsCreator.avgRetention` | Average retention | `"68.2%"` |
| `creatorPieces[]` | Your 6 creator pieces | See format (title, platform, metrics, durationOrFormat, description, watchUrl, gearOrStack, previewGradient, previewType) |
| `creatorSkills[]` | Your skill categories | See format (title, skills array) |

### GitHub Repositories
| Field | What to Replace |
| :--- | :--- |
| `githubProjects[]` | Your 4 open-source repos |
| Fields: `id`, `name`, `problem`, `stars`, `forks`, `lighthouse`, `stack`, `url`, `architectureHighlight` |

### Visual Assets (Zero 404 Guarantee)
All project previews use CSS gradient + SVG wireframe backdrops configured safely in `next.config.*` — no external image dependencies, ensuring **ZERO 404 errors**.

### Navigation & Social Links
All external links are in the format:
- Professional: `https://linkedin.com/in/kaivance-sample`, `https://github.com/kaivance-dev`, `mailto:kai.vance.pro@sample.dev`
- Creator: `https://youtube.com/@kaivance-sample`, `https://instagram.com/kaivance.sample.creatives`

Replace the `kaivance-sample` suffix with your actual handle.

---

## 🎯 Quick Testing Steps

1. **Load** `http://localhost:3001`
2. **Observe** the dark orbital ring hero with "Enter Professional" / "Enter Creator" buttons
3. **Click** either portal button → watch the warp animation expand the ring and land you in the respective realm
4. **Toggle** the mode pill in the top-nav HUD → see CSS custom properties transform (accent hue, glow, border tint) and sections animate via AnimatePresence
5. **Drag** horizontally through the 3D curved gallery → cards follow with GPU-accelerated perspective
6. **Hover** any card → it pauses and scales slightly
7. **Click** any card → the Proof Spotlight Modal opens with KPI metrics and external links
8. **Close** the modal → focus returns to the gallery
9. **Switch** between Professional and Creator modes → verify strict social isolation (LinkedIn only in Pro; YouTube/Instagram only in Creator)
10. **Open** the GitHub Proof Grid (Professional mode) → browse the 4 open-source repos
11. **Resize** the browser window from 375px to 1440px → watch the layout adapt responsively
12. **Enable** `prefers-reduced-motion` in browser dev tools → verify animations degrade gracefully

---

## 📁 Key File Paths

```
src/
├── data/
│   └── portfolio.ts          # 👈 Centralize all fictional sample data here
├── components/
│   ├── PortalHero.tsx      # Orbital ring hero + portal CTA
│   ├── SpatialNavbar.tsx   # Floating HUD with mode toggle
│   ├── CurvedStageGallery.tsx  # 3D curved panoramic gallery
│   ├── ProofSpotlightModal.tsx   # Dark spotlight modal with KPI metrics
│   ├── SkillMatrix.tsx     # Interactive skill tabs + proficiency bars
│   ├── GithubProofGrid.tsx # Bento grid of open-source repos
│   └── SocialHub.tsx       # Isolated social contact hubs
├── app/
│   ├── layout.tsx          # Root layout + Google Fonts (Archivo + Space Grotesk)
│   └── page.tsx            # Main orchestrator + mode logic
└── components/
    └── IconUtils.tsx       # Inline SVG icons (lucide-react compatible)
```

---
**Dev Server:** `http://localhost:3001` (running since start of Phase 2)  
**Build:** `npm run build` — clean build with 0 TypeScript errors (after icon fixes)  
**Next:** Explore the portal, toggle modes, test every interactive feature using the checklist above.