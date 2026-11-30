import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Contenus des pages (textes), un fichier YAML par page et par langue : src/content/pages/<lang>/<page>.yaml */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/pages' }),
  schema: z.record(z.string(), z.any()),
});

/** Articles de blog : src/content/blog/<lang>/<slug>.md */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** balise <title> pour Google (50–60 caractères) ; par défaut : title */
    seoTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    translationKey: z.string().optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    /** rubrique : immobilier | geopolitique | entrepreneuriat */
    category: z.enum(['immobilier', 'geopolitique', 'entrepreneuriat']).optional(),
    /** source d'inspiration (ex. article du blog FFI), affichée en bas d'article */
    source: z.string().optional(),
    /** questions fréquentes affichées en fin d'article + données structurées FAQPage */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

/** Pages piliers SEO (guides de fond) : src/content/piliers/<lang>/<slug>.md */
const piliers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/piliers' }),
  schema: z.object({
    title: z.string(),
    /** balise <title> pour Google (50–60 caractères) ; par défaut : title */
    seoTitle: z.string().optional(),
    description: z.string(),
    /** titre court pour les listes et le fil d'Ariane */
    short: z.string(),
    translationKey: z.string(),
    order: z.number().default(10),
    updated: z.coerce.date(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { pages, blog, piliers };
