import type { APIRoute } from 'astro';
import { SHOW_DRAFTS } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const body = SHOW_DRAFTS
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /cerca/\nDisallow: /grazie/\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
