import { getCollection } from 'astro:content';
import { PILLAR_BASE, type Lang } from '../config/site';

export async function pillars(lang?: Lang) {
  const all = await getCollection('piliers');
  return all.filter((p) => !lang || p.id.startsWith(`${lang}/`)).sort((a, b) => a.data.order - b.data.order);
}
export const pillarLang = (id: string) => id.split('/')[0] as Lang;
export const pillarSlug = (id: string) => id.split('/').slice(1).join('/');
export const pillarHref = (id: string) => `${PILLAR_BASE[pillarLang(id)]}${pillarSlug(id)}/`;

/** getStaticPaths commun (une langue donnée ou plusieurs) */
export async function pillarPaths(langs: Lang[]) {
  const all = await pillars();
  return all.filter((p) => langs.includes(pillarLang(p.id))).map((p) => {
    const siblings = Object.fromEntries(all.filter((o) => o.data.translationKey === p.data.translationKey).map((o) => [pillarLang(o.id), pillarHref(o.id)]));
    const others = all.filter((o) => pillarLang(o.id) === pillarLang(p.id) && o.id !== p.id);
    return { params: { lang: pillarLang(p.id), slug: pillarSlug(p.id) }, props: { entry: p, siblings, others } };
  });
}
