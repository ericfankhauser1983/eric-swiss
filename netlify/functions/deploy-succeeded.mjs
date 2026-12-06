/**
 * IndexNow (Bing, Yandex, Seznam…) — signale les nouveaux articles dès que le site est en ligne.
 *
 * Netlify appelle automatiquement cette fonction après chaque déploiement réussi (événement « deploy-succeeded »).
 * Elle lit les flux RSS des 4 langues, garde les articles publiés depuis 3 jours, ajoute les pages
 * d'accueil et de blog, puis envoie la liste à https://api.indexnow.org (un seul appel).
 * Bing alimente aussi la recherche de ChatGPT et de Copilot. Google n'utilise pas IndexNow (il lit le sitemap).
 *
 * Clé IndexNow : fichier public/5678258dc4e221985a12175bc5caa417.txt (doit rester en ligne à la racine du site).
 * Ajouté le 06/12/2026 (analyse SEO hebdomadaire).
 */
const HOST = 'eric.swiss';
const KEY = '5678258dc4e221985a12175bc5caa417';
const LANGS = ['fr', 'en', 'de', 'it'];
const DAYS = 3;

export const handler = async () => {
  try {
    const since = Date.now() - DAYS * 24 * 3600 * 1000;
    const urls = new Set(LANGS.flatMap((l) => [`https://${HOST}/${l}/`, `https://${HOST}/${l}/blog/`]));
    for (const l of LANGS) {
      const res = await fetch(`https://${HOST}/${l}/rss.xml`);
      if (!res.ok) continue;
      const xml = await res.text();
      for (const item of xml.split('<item>').slice(1)) {
        const link = item.match(/<link>([^<]+)<\/link>/)?.[1];
        const date = Date.parse(item.match(/<pubDate>([^<]+)<\/pubDate>/)?.[1] ?? '');
        if (link && date >= since) urls.add(link);
      }
    }
    const body = { host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: [...urls] };
    const r = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(body),
    });
    console.log(`[indexnow] ${urls.size} URL envoyées, réponse ${r.status}`);
  } catch (e) {
    console.error('[indexnow] échec', e);
  }
  return { statusCode: 200, body: 'ok' };
};
