// Contrôle SEO des articles de blog avant le build (analyse SEO hebdomadaire, 06/12/2026).
// N'échoue jamais : affiche seulement des avertissements dans le log de build.
// Règles (BLOG.md) : seoTitle ≤ 60 caractères, description 140–160 caractères, faq de 3–4 questions.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'src/content/blog';
const warnings = [];
for (const lang of readdirSync(root)) {
  for (const file of readdirSync(join(root, lang)).filter((f) => f.endsWith('.md'))) {
    const fm = readFileSync(join(root, lang, file), 'utf8').split('---')[1] ?? '';
    const get = (k) => fm.match(new RegExp(`^${k}:\\s*"(.*)"\\s*$`, 'm'))?.[1];
    const id = `${lang}/${file}`;
    const seo = get('seoTitle');
    const desc = get('description') ?? '';
    if (!seo) warnings.push(`${id} : seoTitle manquant`);
    else if ([...seo].length > 60) warnings.push(`${id} : seoTitle de ${[...seo].length} caractères (max. 60)`);
    const dl = [...desc].length;
    if (dl < 140 || dl > 160) warnings.push(`${id} : description de ${dl} caractères (140–160)`);
    // faq exigée pour les articles datés à partir du 01/12/2026 (règle ajoutée le 30/11)
    const date = fm.match(/^date:\s*(\S+)/m)?.[1] ?? '';
    if (date >= '2026-12-01' && !/^faq:/m.test(fm)) warnings.push(`${id} : faq manquante`);
  }
}
// Pages fixes et guides piliers : meta description de 140 à 160 caractères (analyse SEO du 28/12/2026, n° 47).
for (const dir of ['src/content/pages', 'src/content/piliers']) {
  for (const lang of readdirSync(dir)) {
    for (const file of readdirSync(join(dir, lang)).filter((f) => /\.(ya?ml|md)$/.test(f))) {
      const txt = readFileSync(join(dir, lang, file), 'utf8');
      const desc = txt.match(/^\s{0,2}description:\s*"(.*)"\s*$/m)?.[1];
      if (!desc) continue;
      const n = [...desc].length;
      if (n < 140 || n > 160) warnings.push(`${dir.split('/').pop()}/${lang}/${file} : description de ${n} caractères (140–160)`);
    }
  }
}

// Règle de contenu : jamais d'impôt foncier en Géorgie (analyse SEO du 21/12/2026, n° 40 d).
const banned = /imp[ôo]t foncier|property tax\b|immobiliensteuer|liegenschaftssteuer|grundsteuer|imposta fondiaria|tassa sulla casa/i;
const scan = (dir) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) scan(p);
    else if (/\.(md|ya?ml|astro|ts)$/.test(entry.name)) {
      readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
        const m = line.match(banned);
        if (m) warnings.push(`${p}:${i + 1} : « ${m[0]} » (règle : ne jamais mentionner d'impôt foncier en Géorgie ; vérifier s'il s'agit bien d'un autre pays)`);
      });
    }
  }
};
scan('src');

if (warnings.length) {
  console.warn(`\n[seo-check] ${warnings.length} avertissement(s) SEO :`);
  for (const w of warnings) console.warn('  - ' + w);
  console.warn('');
} else {
  console.log('[seo-check] conforme (articles, meta des pages, termes interdits).');
}
