import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getBandi, filtri, hubNoindex, isoDate } from '../lib/bandi';
import { FORME, BENEFICIARI, SETTORI, PROVINCE } from '../data/taxonomy';
import { SHOW_DRAFTS } from '../data/site';

// Sitemap generata con le stesse regole delle pagine: niente hub in noindex, niente bozze.
export const GET: APIRoute = async ({ site }) => {
  const bandi = await getBandi();
  const guide = (await getCollection('guide')).filter((g) => !g.data.bozza);
  const oggi = isoDate(new Date());
  const urls: { loc: string; lastmod?: string }[] = [];
  const add = (path: string, lastmod?: string) => urls.push({ loc: new URL(path, site).href, lastmod });

  if (!SHOW_DRAFTS) {
    ['/', '/bandi/', '/scadenze/', '/novita/', '/glossario/', '/verifica-requisiti/', '/consulenza/', '/alert/', '/chi-siamo/', '/metodo-e-fonti/', '/contatti/', '/beneficiari/', '/settori/', '/province/'].forEach((p) => add(p, oggi));
    bandi.forEach((b) => add(`/bandi/${b.id}/`, isoDate(b.data.ultima_verifica)));
    const hub = (prefix: string, slugs: string[], f: (s: string) => (b: (typeof bandi)[number]) => boolean) =>
      slugs.forEach((s) => {
        if (!hubNoindex(bandi.filter(f(s)))) add(`${prefix}${s}/`, oggi);
      });
    hub('/', FORME.map((x) => x.slug), filtri.forma);
    hub('/beneficiari/', BENEFICIARI.map((x) => x.slug), filtri.beneficiario);
    hub('/settori/', SETTORI.map((x) => x.slug), filtri.settore);
    hub('/province/', PROVINCE.map((x) => x.slug), filtri.provincia);
    if (guide.length >= 3) add('/guide/', oggi);
    guide.forEach((g) => add(`/guide/${g.id}/`, isoDate(g.data.aggiornata)));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
