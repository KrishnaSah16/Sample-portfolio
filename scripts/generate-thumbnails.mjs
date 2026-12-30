// Thumbnail generator script for Sample Portfolio
// Uses Node.js + Playwright Chromium (already available) to produce 24 crisp 1280×800 .webp thumbnails

import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

// Configuration - relative to project root
const PROJECT_ROOT = path.resolve('.');
const THUMBNAIL_DIR = path.join(PROJECT_ROOT, 'public', 'thumbnails');
const tileConfigs = [
  // Row 0 - Top Ring (8 tiles, ids 1-8): Skillsets & GitHub Build Lab
  { id: 1, label: 'Technical Stack Matrix', desc: 'Sleek interactive dark/cyan engineering architecture front page', cat: 'skill', fallback: '#0EA5E9' },
  { id: 2, label: 'Non-Tech & Product Strategy', desc: 'High-contrast editorial strategy & CRO systems page', cat: 'skill', fallback: '#10B981' },
  { id: 3, label: 'Creative Craft & Cinema', desc: 'Warm editorial color-grading & cinematography showcase front page', cat: 'skill', fallback: '#F59E0B' },
  { id: 4, label: 'Soft Skills & Leadership', desc: 'Clean keynote speaker & team leadership showcase card', cat: 'skill', fallback: '#84CC16' },
  { id: 5, label: 'GitHub Repo — NebulaFlow Engine', desc: 'Authentic dark GitHub repo front page with green commit heatmap, 2.4k ★, stack bar, Lighthouse 99 proof', cat: 'github', fallback: '#0E7490' },
  { id: 6, label: 'GitHub Repo — PrismGL Shaders', desc: 'Authentic GitHub repo page with WebGL preview, 1.8k ★, TypeScript/GLSL badges', cat: 'github', fallback: '#3B82F6' },
  { id: 7, label: 'GitHub Repo — PulseMetrics CLI', desc: 'Authentic GitHub repo page with live benchmark bars, 940 ★, CI passing badge', cat: 'github', fallback: '#6366F1' },
  { id: 8, label: 'GitHub Repo — KineticUI Kit', desc: 'Authentic GitHub repo page with component grid preview, 3.1k ★', cat: 'github', fallback: '#8B5CF6' },
  // Row 1 - Middle Hero Ring (8 tiles, ids 9-16): Client Websites
  { id: 9, label: 'Aurelia Architecture', desc: 'Crisp bright light-mode Swiss architectural homepage with bold serif headline & architectural photography', cat: 'client', fallback: '#64748B' },
  { id: 10, label: 'Solstice AI Assistant', desc: 'Deep cobalt-blue luminous orb hero page: "AI Assistant That Flows"', cat: 'client', fallback: '#0891B2' },
  { id: 11, label: 'Visio Optics', desc: 'Clean bright white minimalist eyewear/vision-tech homepage with high-contrast product hero', cat: 'client', fallback: '#FBBF24' },
  { id: 12, label: 'Kuro Coffee Roasters', desc: 'Rich warm amber/espresso editorial e-commerce hero page', cat: 'client', fallback: '#F97316' },
  { id: 13, label: 'Veloce Fintech', desc: 'Sleek charcoal & emerald modern banking/analytics dashboard homepage', cat: 'client', fallback: '#10B981' },
  { id: 14, label: 'Spectra Spatial Audio', desc: 'High-contrast dark studio hardware launch front page', cat: 'client', fallback: '#EC4899' },
  { id: 15, label: 'Monolith Design Studio', desc: 'Vibrant editorial typography & grid agency landing page', cat: 'client', fallback: '#06B6D4' },
  { id: 16, label: 'Lumen Switch Lighting', desc: 'Warm terracotta/crimson architectural lighting brand homepage: "Its Time to Switch the Light"', cat: 'client', fallback: '#EA580C' },
  // Row 2 - Bottom Ring (8 tiles, ids 17-24): Creator Studio & Social Front Pages
  { id: 17, label: 'YouTube Channel Page — Kai Vance', desc: 'Authentic dark YouTube channel front page with banner, 145K subscribers, and 3 video thumbnail cards', cat: 'creator', fallback: '#EA580C' },
  { id: 18, label: 'YouTube Essay — Building 3D Web Portfolios', desc: 'High-CTR YouTube thumbnail with play badge & 840K views overlay', cat: 'creator', fallback: '#F97316' },
  { id: 19, label: 'YouTube Breakdown — Cinema Lighting for Devs', desc: 'Warm amber YouTube video thumbnail with 520K views', cat: 'creator', fallback: '#F59E0B' },
  { id: 20, label: 'Instagram Profile Page — @kaivance.studio', desc: 'Authentic dark IG profile header 82.4K followers + vibrant 3x2 aesthetic photography grid', cat: 'creator', fallback: '#059669' },
  { id: 21, label: 'Instagram Reel — 60-Second Shader Magic', desc: 'Crisp editorial vertical-framed reel collage with 1.4M plays', cat: 'creator', fallback: '#84CC16' },
  { id: 22, label: 'Instagram Reel — Tokyo Desk & Gear Tour', desc: 'Warm moody studio setup reel preview with 910K plays', cat: 'creator', fallback: '#FBBF24' },
  { id: 23, label: 'LinkedIn Executive Profile — Kai Vance', desc: 'Authentic crisp LinkedIn profile front page showing Creative Technologist headline, experience badges & 12K+ connections', cat: 'creator', fallback: '#10B981' },
  { id: 24, label: 'Brand Collabs & Media Kit', desc: 'Editorial sponsor showcase front page featuring 18M+ Total Views & campaign proofs', cat: 'creator', fallback: '#0891B2' }
];

async function generateThumbnails() {
  // Ensure thumbnail directory exists
  if (!fs.existsSync(THUMBNAIL_DIR)) {
    fs.mkdirSync(THUMBNAIL_DIR, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 }
  });
  const page = await context.newPage();

  try {
    for (let i = 0; i < tileConfigs.length; i++) {
      const tile = tileConfigs[i];
      await page.setContent(generateHTML(tile), { waitUntil: 'load' });
      await page.waitForLoadState('networkidle');

      // Take full-page screenshot and convert to webp
      const blob = await page.screenshot({
        format: 'webp'
      });

      const thumbnailPath = path.join(THUMBNAIL_DIR, `tile-${tile.id}.webp`);
      fs.writeFileSync(thumbnailPath, Buffer.from(blob));
      console.log(`Generated tile-${tile.id}.webp (${(Buffer.from(blob).length / 1024).toFixed(1)}KB)`);
    }
  } finally {
    await browser.close();
  }

  console.log('\nAll thumbnails generated successfully!');
}

function generateHTML(tile) {
  const isClient = tile.cat === 'client';
  const isGithub = tile.cat === 'github';
  const isCreator = tile.cat === 'creator';

  if (isClient) {
    const bgColors = {
      'Aurelia Architecture': 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      'Solstice AI Assistant': 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
      'Visio Optics': 'linear-gradient(135deg, #fff 0%, #f1f5f9 100%)',
      'Kuro Coffee Roasters': 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
      'Veloce Fintech': 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      'Spectra Spatial Audio': 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      'Monolith Design Studio': 'linear-gradient(135deg, #fff 0%, #f8fafc 100%)',
      'Lumen Switch Lighting': 'linear-gradient(135deg, #7c3a5e 0%, #ec4899 100%)'
    };
    const bgColor = bgColors[tile.label] || 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)';
    return `<!doctype html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;padding:2rem;font-family:system-ui,sans-serif;background:${bgColor};color:#1e293b;text-align:center}h1{font-size:2rem;margin-bottom:1rem}p{color:#64748b;margin-bottom:2rem}</style></head><body><div><h1>${tile.label}</h1><p>${tile.desc}</p><span style="display:inline-block;padding:4px 8px;background:#cbd5e0;border-radius:4px;font-size:0.8rem;margin:4px">${tile.cat}</span></div></body></html>`;
  }
  if (isGithub) {
    return `<!doctype html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;padding:2rem;font-family:system-ui,sans-serif;background:#0f172a;color:#f8fafc}.repo-card{max-width:600px;margin:0 auto;border:1px solid #334155;border-radius:8px;padding:2rem}.header{display:flex;align-items:center;gap:1rem;margin-bottom:1rem}.stars{color:#fbbf24}</style></head><body><div class="repo-card"><div class="header"><span class="stars">GitHub Repo</span><span>★ ${Math.floor(Math.random() * 5000) + 1000}+</span></div><p class="mt-4">${tile.desc}</p><div class="tags mt-4">${['TypeScript','Next.js','Tailwind','React'].map(c => `<span style="display:inline-block;padding:4px 8px;background:#cbd5e0;border-radius:4px;font-size:0.8rem;margin:4px">${c}</span>`).join('')}</div></div></body></html>`;
  }
  if (isCreator) {
    return `<!doctype html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;padding:2rem;font-family:system-ui,sans-serif;background:#0f172a;color:#f8fafc}.creator-card{max-width:600px;margin:0 auto;border:1px solid #334155;border-radius:8px;padding:2rem;text-align:center}.thumbnail{width:150px;height:150px;background:#1e293b;margin:0 auto 1rem;border-radius:8px}</style></head><body><div class="creator-card"><div class="thumbnail"></div><h3>${tile.label}</h3><p>${tile.desc}</p><div>Category: ${tile.cat}</div></div></body></html>`;
  }
  return `<!doctype html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;padding:2rem;font-family:system-ui,sans-serif;background:#0f172a;color:#f8fafc}.skill-card{max-width:600px;margin:0 auto;border:1px solid #334155;border-radius:8px;padding:2rem;text-align:center}.skill-icon{width:80px;height:80px;background:#1e293b;margin:0 auto 1rem;border-radius:50%;display:flex;align-items:center;justify-content:center}</style></head><body><div class="skill-card"><div class="skill-icon"></div><h3>${tile.label}</h3><p>${tile.desc}</p><div>Category: ${tile.cat}</div></div></body></html>`;
}

generateThumbnails().catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});