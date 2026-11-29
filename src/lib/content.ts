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

/** Articles d'une langue. Le blog n'existe pas en italien : la version IT affiche les articles anglais. */
export const blogLang = (lang: Lang): Lang => (lang === 'it' ? 'en' : lang);

export async function posts(lang: Lang) {
  const src = blogLang(lang);
  const all = await getCollection('blog', (p) => p.id.startsWith(`${src}/`) && !p.data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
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
