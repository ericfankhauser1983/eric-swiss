import { getEntry, getCollection } from 'astro:content';
import { marked } from 'marked';
import { LANGS, path, type Lang, type RouteKey } from '../config/site';

export async function page(lang: Lang, name: string): Promise<any> {
  const e = await getEntry('pages', `${lang}/${name}`);
  if (!e) throw new Error(`Contenu manquant : src/content/pages/${lang}/${name}.yaml`);
  return e.data;
}

export function alternates(key: RouteKey): Record<Lang, string> {
  return Object.fromEntries(LANGS.map((l) => [l, path(key, l)])) as Record<Lang, string>;
}

export function md(s: string = ''): string {
  return marked.parse(s, { async: false }) as string;
}

/** Articles d'une langue. En italien (blog lancé le 30/11/2026), les articles IT d'abord ;
 *  avec `withFallback`, la page blog IT ajoute ensuite les anciens articles anglais sans version italienne. */
export const blogLang = (lang: Lang): Lang => lang;

const byDate = (a: any, b: any) => b.data.date.valueOf() - a.data.date.valueOf();

export async function posts(lang: Lang, opts: { withFallback?: boolean } = {}) {
  const all = await getCollection('blog', (p) => !p.data.draft);
  const own = all.filter((p) => p.id.startsWith(`${lang}/`)).sort(byDate);
  if (lang !== 'it' || !opts.withFallback) return own;
  const keys = new Set(own.map((p) => p.data.translationKey));
  const en = all.filter((p) => p.id.startsWith('en/') && !keys.has(p.data.translationKey)).sort(byDate);
  return [...own, ...en];
}

export function postSlug(id: string) {
  return id.split('/').slice(1).join('/');
}

export function postHref(_lang: Lang, id: string) {
  // la langue réelle de l'article est celle de son dossier (un lecteur IT est envoyé vers l'article EN)
  return `${path('blog', id.split('/')[0] as Lang)}${postSlug(id)}/`;
}

export function readingTime(body: string = '') {
  return Math.max(1, Math.round(body.split(/\s+/).length / 220));
}
