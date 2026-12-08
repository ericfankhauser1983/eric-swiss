// Génère les images d'une séquence de Stories Instagram (1080 x 1920) aux couleurs d'eric.swiss.
// Usage : node scripts/instagram-story.mjs <sequence.json> <dossier-de-sortie>
// Le JSON : { "frames": [ { "type": "hook|stat|sticker|payoff|cta", "kicker": "…", "title": "…",
//   "lines": ["…"], "source": "…", "sticker": "texte indicatif de l'emplacement du sticker", "cta": "…" } ] }
// Les stickers interactifs (quiz, sondage, question, lien) s'ajoutent ensuite dans l'application Instagram,
// dans la zone laissée vide (champ « sticker » du JSON = consigne pour Eric, non imprimée sur l'image).
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

// Playwright est préinstallé globalement dans l'environnement de Claude (require, pas import).
const { chromium } = createRequire(import.meta.url)('playwright');

const [, , input, outDir = 'stories-out'] = process.argv;
if (!input) { console.error('Usage : node scripts/instagram-story.mjs <sequence.json> <dossier>'); process.exit(1); }
const seq = JSON.parse(readFileSync(input, 'utf8'));
mkdirSync(outDir, { recursive: true });
const logo = 'data:image/png;base64,' + readFileSync(resolve('public/images/ef-foil@2x.png')).toString('base64');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const css = `
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;font-family:'Inter Display','Inter',sans-serif;color:#F5F0E7;background:#112150;position:relative;overflow:hidden}
.bg{position:absolute;inset:0;background:radial-gradient(1200px 900px at 85% 10%,rgba(173,142,104,.22),transparent 60%),radial-gradient(900px 700px at 0% 100%,rgba(173,142,104,.14),transparent 60%)}
.frame{position:absolute;inset:40px;border:2px solid rgba(173,142,104,.45)}
.safe{position:absolute;left:110px;right:110px;top:300px;bottom:290px;display:flex;flex-direction:column;justify-content:center;gap:44px}
.kicker{font-size:34px;letter-spacing:.18em;text-transform:uppercase;color:#AD8E68;font-weight:600}
h1{font-size:96px;line-height:1.05;font-weight:700;letter-spacing:-.02em}
h1.xl{font-size:118px}
.lines{display:flex;flex-direction:column;gap:26px}
.line{font-size:58px;line-height:1.15;font-weight:500}
.line b{color:#AD8E68;font-weight:700}
.card{background:#F5F0E7;color:#112150;padding:56px 60px;border-radius:28px}
.card .line{font-size:56px}
.card .line b{color:#112150}
.source{font-size:28px;color:rgba(245,240,231,.65);line-height:1.35}
.sticker{height:420px}
.cta{display:inline-block;background:#AD8E68;color:#112150;font-size:52px;font-weight:700;padding:30px 48px;border-radius:999px;align-self:flex-start}
.foot{position:absolute;left:110px;right:110px;bottom:150px;display:flex;justify-content:space-between;align-items:center;font-size:30px;color:rgba(245,240,231,.75)}
.foot img{height:64px}
`;

function body(f) {
  const lines = (f.lines || []).map((l) => `<div class="line">${esc(l).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</div>`).join('');
  const kicker = f.kicker ? `<div class="kicker">${esc(f.kicker)}</div>` : '';
  const title = f.title ? `<h1 class="${f.type === 'hook' ? 'xl' : ''}">${esc(f.title)}</h1>` : '';
  const block = f.type === 'stat' || f.type === 'payoff' ? `<div class="card"><div class="lines">${lines}</div></div>` : lines ? `<div class="lines">${lines}</div>` : '';
  // zone laissée vide pour le sticker natif ; l'emplacement est indiqué dans le kit envoyé à Eric
  const sticker = f.type === 'sticker' || f.sticker ? '<div class="sticker"></div>' : '';
  const cta = f.cta ? `<div class="cta">${esc(f.cta)}</div>` : '';
  const source = f.source ? `<div class="source">${esc(f.source)}</div>` : '';
  return `${kicker}${title}${block}${sticker}${cta}${source}`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
for (const [i, f] of seq.frames.entries()) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="bg"></div><div class="frame"></div><div class="safe">${body(f)}</div><div class="foot"><span>@eric_fankh</span><img src="${logo}"></div></body></html>`;
  await page.setContent(html, { waitUntil: 'load' });
  const file = join(outDir, `story-${String(i + 1).padStart(2, '0')}.png`);
  await page.screenshot({ path: file });
  console.log(file);
}
await browser.close();
