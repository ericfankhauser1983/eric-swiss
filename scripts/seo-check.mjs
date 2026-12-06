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
if (warnings.length) {
  console.warn(`\n[seo-check] ${warnings.length} avertissement(s) SEO sur les articles :`);
  for (const w of warnings) console.warn('  - ' + w);
  console.warn('');
} else {
  console.log('[seo-check] articles conformes (seoTitle, description, faq).');
}
